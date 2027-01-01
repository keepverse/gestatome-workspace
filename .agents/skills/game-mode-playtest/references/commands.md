# Commands, flags, and evidence for `tools/playtest`

All commands run from the worktree root:

```sh
node tools/playtest/playtest.mjs <command> [options] --config <config-path.json>
```

`--config` may be omitted if `PLAYTEST_CONFIG` is set or `playtest.config.json` exists in the current directory. `help` prints the command list. Every UI command auto-starts the daemon if it is not running (after Studio has `launch`ed).

## Config for a game

`init` creates a JSON file outside Git, with default directories next to it:

| Field | Meaning |
|---|---|
| `name` | Run name, used in log/status |
| `sourceReleaseDir` | Read-only source install for `prepare` to copy (may be omitted if the Lead provided a copy) |
| `releaseDir` | The copy that will run; **must not equal** `sourceReleaseDir`; game writes data here |
| `expectedCommit` | 12–40 hex digits of the commit in `release.json` to check at `verify` |
| `studioPort`, `roomPort` | Loopback ports for Studio and the room; must differ, differ from 1234, and be free |
| `evidenceDir` | Where evidence goes, outside Git; must not be inside `releaseDir` |
| `profileDir` | Separate Edge profile, outside Git; delete/recreate for each first-run measurement |
| `gameOrigin` | Optional `http://127.0.0.1:<port>`; if omitted, `verify` derives the origin from the open game window |
| `strataMetricsUrl` | Default `http://127.0.0.1:18090/metrics`; read aggregate numbers only |
| `browser` | `executablePath` Edge, `headless` (default true), `viewport`, `playwrightCore` |

Only the fields above are part of "bound to one game". Do not add answers, scripts, or move lists to the config.

## Preparation / processes

| Command | What it does |
|---|---|
| `init --run <dir> --source <source-install> --commit <sha> --studio-port <p> --room-port <p>` | Create `playtest.config.json` + evidence/harness directories |
| `prepare` | Copy the install with robocopy `/XJ /MT:32` (no junctions), recreate all Windows junctions in the copy, compare file/folder/link counts with the source, run `game-release-check.mjs --verify`. Refuses a non-empty destination. Writes `harness/setup.json` and `timings.jsonl`. Measured: ~40s (copy ~15s, junction ~0.5s, scan ~2.7s, manifest verify ~22s) for 70,296 files / 7,743 folders / 911 junctions |
| `launch` | Run `tools/game-release-launch.mjs --no-open` in `releaseDir` with configured ports; write `harness/launch.log`, `harness/launch.json`; returns immediately if Studio is already ready |
| `start` / `up` | `start`: open hidden Edge daemon + `?studio=game` page; `up` = `launch` + `start` |
| `verify [--origin ...]` | Read `releaseDir/release.json`, compare `expectedCommit`, call `GET /api/studio-game` on the game origin (not Studio, not 1234) and compare `buildId`; write `harness/verify.json` |
| `status` | Daemon PID, target, page count, current turn |
| `stop` | Close the hidden browser + daemon; does not stop the Studio server |
| `down [--servers]` | `stop`; with `--servers`, stop listeners on `studioPort`, `roomPort`, and the discovered game port (use only when you launched them yourself) |

## UI loop

### `look` and `snap`

`look` returns:

```
page[1] http://127.0.0.1:<game-port>/?chat=<id> "Marinara Engine"
flags: game-chat | idle | input=READY | next=none | choices=4 | dialogs=0
--- PANEL ---        (text of the card currently shown, button/input labels stripped)
--- DIALOGS ---      (if any overlay role=dialog/dialog[open])
--- BODY TEXT ---    (text the player sees across the whole page, innerText)
ACTIONS (N shown / M in DOM):
  e123  button   "Logs"
  e124  textarea "What do you do?"
```

- `--all-actions`: print elements outside the viewport or occluded; by default only in-viewport elements.
- `--full`: longer body text (default truncated to 5000 characters).
- `--json`: print the daemon's raw JSON result (works for every UI command; useful for debugging/upgrading); `metrics --json` prints timings.
- `--shot <label>`: also save image/text/ui like `snap`.
- `snap [label] [--full-page]` saves `evidence/shots/<label>.png`, `.txt` (META + PANEL + full BODY), `.ui.json` (meta + elements + flags). Duplicate labels get `-2`, `-3` appended so old evidence is not overwritten.

Flags:

| Flag | DOM meaning |
|---|---|
| `surface` | `studio`, `game-chat`, `game-home`, `other` by URL |
| `generating(signals)` | Presence of "The Game Master is writing…/Still waiting…/Preparing the scene/Generating sprites" text or an Interrupt/Resume button **without** a Next/composer. An Interrupt button still shown while an unread card is open (with Next) is **not** counted as generating |
| `input=READY/busy/absent` | `textarea[data-chat-composer]` visible, not disabled, placeholder not "Prepare your next move…" |
| `next=Next,Reveal,Return` | Navigation buttons of the currently shown card (marked `(disabled)` when locked) |
| `choices=N` | Number of `[data-testid=choice-card]` cards currently shown |
| `dialogs=N` | Number of visible `dialog[open]`, `[role=dialog]`, `[aria-modal=true]` |

`look` writes `harness/last-state.json` (latest DOM state) for tool/debug upgrades. `click`, `reload`, `advance` also update that file.

### `click`, `type`, `select`, `key`, `scroll`, `reload`

```sh
$P click e12
$P click --text 'Chơi tiếp ↗'
$P click --role button --name 'Next' --exact
$P click --selector '[data-testid="choice-card"]' --last
$P type e120 --file <run-dir>\title.txt
$P type e120 'Short text'
$P select e124 --value sfw
$P key Escape            # or --ref eN / --selector CSS
$P scroll --down --amount 600 [--ref eN]
$P reload
```

- Ref `eN` is a stable DOM node within one page; reload/re-render invalidates it. On not-found, `look` again.
- `click` waits for Playwright actionability; then settles for 120 ms by default (`--settle <ms>`). If clicking a suggestion card or a button transitions the page to generating in game-chat, the tool auto-creates `turns/turn-NN/action.txt`, logs `turns.jsonl`, and prints `turnStarted turn-NN (...) -> run wait --turn`.
- `type` overwrites the entire content (reports `replaced N`), does not auto-send. `--file` reads UTF-8 and preserves newlines.
- `reload` triggers a real browser reload; then wait with `wait --ready` / `wait --text "Inventory"` before `look`.
- There is no HTTP command to operate the game; `click`/`type` all go through the DOM.

### `send` and `wait --turn`

```sh
# 1) Write the prediction into evidence/journal.md first
$P send --file <run-dir>\action.txt
# 2) Immediately after:
$P wait --turn --timeout 300000
```

`send`:
1. Refuses if generating or if the composer is missing.
2. Fills `textarea[data-chat-composer]`, waits 70 ms for React, checks whether the `Send game turn` button is disabled.
3. If disabled: reports a quick error with flags (`Send button is disabled after typing...`), **keeps the draft in the composer**, creates no turn/folder (close the overlay/panel and resend).
4. If sent: creates `evidence/turns/turn-NN/action.txt`, writes `harness/turns.jsonl`, sets the `startedAt` marker, prints flags immediately (usually `generating(writing-status+interrupt-button)`).

`wait --turn`:
- Polls the DOM until `!generating` and (`composerReady` or a `Next/Reveal` present) and content/choices changed since sending, stable for 140 ms. Overlay/dialogs **do not** block completion; they are recorded in `events`/flags for you to handle.
- Prints `gmWait` (from send click to completion), `firstWriting=+...`, `firstContent=+...`, the `events` timeline, UI requests in the turn (`method status duration path`, pathname only), flags, and the current panel.
- **Does not** auto-click Next, auto-pick a choice, or auto-conclude. The panel is printed with the note "not a substitute for advance + reading".
- Default timeout 300000 ms; exit code 2 on timeout. Do not resend before checking `look`/`strata`.
- First turn may take 4 minutes due to model load; later turns 6–15 seconds (depends on machine/model).

Other `wait` forms: `--ready`, `--input`, `--page '?chat='`, `--text "..."`, `--gone "..."`, `--selector CSS`, `--selector-gone CSS`, `--change`; all accept `--timeout <ms>` (default 30 s, `--page` 30 s) and report `uiWait`. `wait --page` waits for a page whose URL contains the string, then selects it as target (used when Studio opens a new game window, which may start at `about:blank` or "Đang mở phòng nhập vai…").

### `advance`

```sh
$P advance [--label turn-01] [--max 40] [--no-shots] [--settle 70] [--change-timeout 4000]
```

- Clicks only `Next`/`Reveal` (and `Reveal`/`Hiện` when text is machine-typing). **Does not** click choices, does not click `Return` (exit with `review-mode`), does not close dialogs.
- Each card saved as `evidence/turns/<label>/card-XX.png` (default; `--no-shots` to disable) and `card-XX.txt` (META + PANEL + BODY), updating `cards.json`. Prints the full card text, `CHOICES` (with ref/disabled/locked), dialog/toast, final flags, and related actions.
- Stops on: `input-ready`, `choices`, `dialog`, `generating`, `review-mode`, `no-change`, `max-cards`. Re-running with the same `--label` continues card numbering, does not overwrite old cards, and skips if the panel is identical to the just-saved card.
- Timing reported: `cardStep`, `click`, `settle`, `collect`, `shot`.
- While waiting for Reveal/Next, the tool waits for a minimum DOM change ~20 ms per poll; no fixed timeout like "400 ms + 2×500 ms" as in the old script.

### `pages`, `focus`, `net`, `strata`, `metrics`

- `pages`: list index, URL, title, `*` for the selected page. `focus auto|index|url-substring`: manual selection; `auto` prioritizes game `?chat=` > game home > Studio.
- `net [--since N] [--limit 40]`: `xhr/fetch/document` requests made by the **browser** from the UI (method, status, duration, pathname; `chat` query redacted to `?chat=<id>`; no headers/body). Observation/evidence only.
- `strata`: read `strataMetricsUrl` (loopback, not 1234) and print aggregate fields only: `loaded`, `managed`, `phase`, `idle_minutes`, `error`, `loads`, `engine.{model,max_context,kv,mtp,batch_slots_granted}`, `live.{state,queued}`. Does not call generation endpoints.
- `metrics [--json]`: read `harness/timings.jsonl`, print p50/p95/max per command and totals:
  - **GM wait**: sum of `gmWaitMs` from `wait --turn`;
  - **UI wait**: sum of `uiWaitMs` from other `wait`;
  - **Card step/capture**: sum of `cardStepMs` from `advance` (image capture included);
  - **Action clicks**: `actionMs` of click/type/key/scroll/select;
  - **Tool command latency**: p50/p95/max of look/click/type/send/snap/pages/status/net/verify/strata (excludes wait/advance/prepare/launch).

## Evidence structure

```
<evidenceDir>/
  journal.md                     # you write: time, observation, action, prediction, result, evidence
  report.md                      # final report
  shots/<label>.png|.txt|.ui.json # your own snaps
  turns/turn-NN/
    action.txt                   # action sent (auto-saved)
    card-01.png|.txt ...         # each card: image + full text
    cards.json                   # card metadata + stopReason
  harness/
    setup.json launch.log launch.json verify.json
    timings.jsonl                # all UI commands + prepare/launch
    network.jsonl                # browser requests from UI (pathname)
    turns.jsonl                  # send markers, action source (composer/choice-card/button-click)
    progress.json                # turnCounter/currentTurn
    last-state.json              # latest DOM state (debug/upgrades)
    logs/daemon.log
    daemon.json                  # runtime, deleted on stop
```

Do not commit `evidenceDir`, `releaseDir`, `profileDir`, config with machine paths, or any game data/images/logs into Git.

## Common screen flow (observed on the install)

These are UI labels to recognize state, not a move script:

- **Studio**: the `?studio=game` page may show Welcome/persona (the save button sits in `dialog[open] .popup-button-ok`, not a `<button>`), then dialog `#studio-books` tab **Chơi nhập vai**. `Tạo thế giới` opens the form (fields with Vietnamese placeholders: `Tên chuyến phiêu lưu`, `Bạn sẽ là ai?`, `Mỗi dòng ghi tên một vật`, `Mỗi dòng một nơi…`; the `Tạo ván và vào chơi ↗` button is at the bottom of the form, Playwright auto-scrolls to it when using `--text`/ref). `Chơi tiếp ↗` reopens a saved game.
- **Opening the game room**: after creating, Studio opens a new tab that may sit at `about:blank` with text `Đang mở phòng nhập vai…` for a few seconds to ~20 seconds; `wait --page "?chat="` waits for the game URL, then `wait --ready` / `wait --text "Start Game"`.
- **First game**: tutorial dialog `Welcome to Marinara Engine!` (`Skip Tutorial`/`Next`), tip `Make this chat your own` (`Got it`), `Start Game` button → intro card + `Continue` → `CHOOSE YOUR ACTION`/`NARRATION` screen, tip `Game Settings is available in this game` (`Skip`/`Open Game Settings`), and **Game Help auto-opens** ~0.6s into the first chat (close with `Escape` or click the guide text). Game Help auto-opens only once per profile; `wait --turn` still completes if it appears mid-turn.
- **In game**: bottom panel has `Narration`/speaker name + `Next`/`Reveal`, row of `Logs`, `Inventory N`, `Combat`, `Collapse narration`; input `What do you do?`, `Send game turn`, `Roll dice`; suggestion cards `[data-testid=choice-card]` (temporarily disabled for a few hundred ms to prevent mis-clicks); corner buttons `Game Settings`, `Open world`, `Open Game controls`, `Open Session`…; top bar `Home`.
- **Overlays/panels**: Logs/Inventory/World/Game controls/Checkpoints are `role=dialog`/stacked dialogs; World has tab `Map … Close`; Logs closes via `Close logs` (Escape does not close); Inventory `Close inventory`; Game controls → `Checkpoints` → `Load` → confirmation dialog `Load`/`Cancel`.