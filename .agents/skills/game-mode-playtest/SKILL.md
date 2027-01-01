---
name: game-mode-playtest
description: "Independent playtest of Dynamic Story Studio's Game Mode using a reusable tool set (hidden browser daemon + CLI): prepare a copy, enter Studio/game via UI, read real logs/images, keep a journal and evidence, separate tool/UI/GM time, manually handle uncovered situations then upgrade the tool. Use when assigned to playtest an install or to reuse/upgrade the playtest harness."
---

# Playtesting Game Mode with the reusable harness

Read the independent playtest rules in [game-delivery-lead/references/playtest.md](../game-delivery-lead/references/playtest.md) first. This skill adds **how to use the tool set**; the old rules still hold: only the install, entry path, in-world goal, time limit, and evidence location are given; do not read source, saves, hidden prompts, GM data, or old reports; do not use HTTP/API to play instead of the UI; read each result before choosing the next action.

The only exception allowed to touch source code is **the harness's own code** (`tools/playtest/**`, its tests, this skill's docs) when a tool upgrade is needed. Do not read/modify Game Mode source, saves, metadata, or run data.

## 1. One-time setup per run (only config differs)

Choose a run directory **outside Git** (e.g. `<playtest-run-dir>/`) and separate config. Do not share evidence/profile directories with other runs. Pick an unused loopback port; do not use 8150/8151 if another replay is running, and never use 1234.

```sh
cd <worktree>
RUN='<playtest-run-dir>'
node tools/playtest/playtest.mjs init --run "$RUN" \
  --source '<release-dir>' \
  --commit <12-40 hex commit in release.json> \
  --studio-port 8170 --room-port 8171
export PLAYTEST_CONFIG="$RUN\\playtest.config.json"   # PowerShell: $env:PLAYTEST_CONFIG=...
node tools/playtest/playtest.mjs prepare     # copy install + recreate junction + verify manifest (~40s measured, mostly manifest verify); does not write the original
node tools/playtest/playtest.mjs launch      # open Studio/room in background on configured ports
node tools/playtest/playtest.mjs start       # open hidden Edge, separate profile, ?studio=game page
node tools/playtest/playtest.mjs wait --ready --timeout 15000
```

- `prepare` only reads the original; it refuses a non-empty destination and refuses source == destination. If the Lead already provided a copy, set `releaseDir` in config to that copy and skip `prepare`.
- `up` = `launch` + `start`. When the game window opens for the first time, run `node tools/playtest/playtest.mjs verify` to compare commit/build/release against the real game server (like `verify-play-build.mjs`, only calls `/api/studio-game` to get the build ID).
- Write the task start time and deadline into `evidence/journal.md` **immediately**. Do not extend the deadline.
- Only use `down --servers` for the main servers you started with `launch`; it only stops listeners on ports in config. Do not stop Strata `18090` or another run's process/copy. If the Lead started the server, only `stop` your own daemon.

Architecture: a Node daemon holds the Playwright connection to hidden Edge; the CLI only sends commands over loopback to the daemon. So `look`/`click`/`type` are usually tens–hundreds of ms, not restarting the browser or writing new scripts. `tools/playtest/` never calls game generation endpoints; all play actions go through the DOM/UI like a player.

## 2. Play loop as if looking at the UI

Each step: **look → read → decide → mechanical action → wait for UI/GM → read the real result**.

1. **Look**: `look` prints the real DOM state (flags, current panel, body text, actionable elements with `eN` refs). `look --shot <label>` or `snap <label>` saves image + text + UI JSON when evidence is needed. `pages`/`focus auto` selects the right game window; after Studio opens a new window, `wait --page "?chat="` forces the target to the game window.
   - `flags` are **DOM facts**, not bug conclusions: `generating(...)`, `input=READY/busy/absent`, `next=Next/Reveal`, `choices=N`, `dialogs=N`.
   - `--- DIALOGS ---` lists open overlays (tutorial, Game Help, Logs, Inventory, World, Checkpoints, Load confirmation…). Read overlay text before clicking.
   - `ref` only lives on the current DOM node; reload/re-render can invalidate old refs. On "stale / not found", `look` again.
2. **Mechanical action**: `click eN` (or `--text`, `--role/--name`, `--selector`), `type eN --file <file>` (or text), `select`, `key Escape`, `scroll`. For free-form action input, write content to a file then `send --file <file>` (the tool fills the composer and clicks Send, auto-creating `turns/turn-NN/action.txt`). `send` fails fast if Send is locked (usually because a World panel/overlay is open) and keeps the draft; close the panel then resend.
3. **Choosing a suggestion card**: a `[testid=choice-card]` card may be `[disabled]` for a few hundred ms at first to prevent mis-clicks; `look` again until disabled clears. `click eN` on a card means **you** chose the move; the tool only sends and starts tracking the turn (`turnStarted turn-NN`). Never let the tool choose for you.
4. **After sending, wait for the GM correctly**: before sending, write the action + a **short falsifiable prediction** in the journal. After sending, immediately run `wait --turn --timeout 300000`:
   - `wait --turn` measures `gmWait` from click-send until the card/input is ready, records `firstWriting`, `firstContent`, timeline and UI requests created. It **does not** read or summarize content for you.
   - First turn may take 4 minutes due to model loading; later turns usually 6–15 seconds. Do not resend while flags still show `generating`; if it times out, `look`/`strata` (aggregate metrics only) to see whether it is still waiting or errored, then decide.
   - An overlay may auto-open mid-turn (e.g. first-time Game Help): `wait --turn` still ends when card/input is ready and **reports the dialog in flags/events**; handle the overlay after waiting, no need to wait 5 minutes.
5. **Read the real result before continuing**: run `advance` to click `Next`/`Reveal` through each card, saving each card as image + text into `evidence/turns/turn-NN/` and printing all card text to screen. Then:
   - **Read every card** (printed text + open/read `card-XX.png` with the image reader) and **read UI logs/state** (`look`, `snap` as needed) before choosing the next action.
   - `advance` stops at `input-ready`, `choices`, `dialog`, `review-mode`, `generating` or `no-change`. If it stops mid-way, handle the overlay/situation manually then rerun `advance --label turn-NN` (it continues card numbering, merging `cards.json`).
   - `wait --turn` is only a "new result available" signal; **do not** use the `wait` summary in place of reading cards/images. Do not conclude product bugs on behalf of the player; record prediction, observed facts, and unclear parts.
6. **Keep the journal live** during play (`evidence/journal.md`): each entry has timestamp, observation, action, prediction before sending, real result, evidence path. Keep old predictions when wrong; append later results. Use `snap` before/after when state must be proven.

## 3. Overlays, panels, reload and re-entry

- Common first-time overlays: Welcome/persona, Marinara tutorial (`Skip Tutorial`, `Next`, `Got it`), tip `Game Settings is available…` (`Skip` / `Open Game Settings`), auto `Game Help` (close with `Escape` or click per on-screen instructions), Logs/Inventory/World/Game controls/Checkpoints (dialogs with their own close button; `Escape` does not always close — read `look` to find `Close logs`, `Close inventory`, tab `Close`…). The tool only reports; **you** decide to close/skip or read.
- A World/Sim panel or overlay covering input can disable Send. `send` reports an error + flags; close the panel via the UI button (`click` by ref) then resend.
- `reload` reloads the real game page, wait `wait --ready` or `wait --text "Inventory"` then `look`/`snap` to compare before/after. Re-enter from Home: click `Home` → read Recent chats → click the chat card; from Studio: `Chơi tiếp ↗`. Do not resend costly actions when unsure whether saved.
- Checkpoints: Game controls → `Checkpoints` → `Load` → confirmation dialog (`Load`/`Cancel`). The tool sees the dialog and refs; the decision is yours; screenshot before/after.
- `net` only **reads** UI requests already sent, for evidence/analysis; do not copy/replay requests. `strata` only reads aggregate numbers (`loaded`, `phase`, `live.state/queued`, `loads`, model) from `127.0.0.1:18090/metrics`; no generation endpoints, no trying 1234.

## 4. When the tool does not cover a situation (manual → upgrade cycle)

1. **Record**: `snap unknown-<description>`; `look --full --all-actions` (or `--json`) to see every element/role/text. Write clearly where the screen is, which button/label really exists, what the tool reports or lacks.
2. **Handle manually via UI**: use generic commands `click --text/--role/--name/--selector`, `key`, `type`, `scroll`, `reload`. Do not edit code/flags/save/metadata, do not use game HTTP/API. Log each step + evidence; if stuck, save `snap` and report it reproducible.
3. **Upgrade the tool** (harness code, not game code): read [references/upgrading.md](references/upgrading.md). Summary: add recognition labels/buttons/wait states into `tools/playtest/lib/inpage-runtime.js` or handlers/CLI in `daemon.mjs`/`playtest.mjs`; write a reproduction fixture/test into `tests/playtest-harness.test.mjs`; run `node --test tests/playtest-harness.test.mjs`; retry the exact situation via UI on the real build; record before/after. Keep the limits: the tool does not choose moves, conclude bugs, read saves/source, or call play APIs.
4. **Reuse**: next run only changes config (copy dir/port/evidence/commit), same commands; upgraded situations must be recognized by the tool while the manual path remains. Record tool changes in a separate commit or harness branch, do not mix run data.

## 5. Measurement and reporting

- `metrics` aggregates `harness/timings.jsonl`: p50/p95 per command, total **GM wait** (`wait --turn`), **UI wait** (other `wait`s), **card step/capture** (`advance`, including images), **tool latency** (look/click/type/send/snap…). In reports separate these three time types; do not subtract GM wait time or call it savings.
- Final report (`evidence/report.md`): start/stop time, verified install/commit/build, entry path, number of turns with real responses, proven coverage table (which actions via tool, which images/text read), uncovered situations, limits, open items. The report is yours, not the tool's.

## 6. Common commands

```sh
P='node tools/playtest/playtest.mjs'
$P look [--shot label] [--full] [--all-actions]
$P snap <label> [--full-page]
$P click <ref> | --text '...' | --role button --name '...' | --selector '...'
$P type <ref> --file <run-dir>\input.txt
$P send --file <run-dir>\action.txt
$P wait --turn --timeout 300000
$P advance [--label turn-01] [--max 40] [--no-shots]
$P wait --ready | --input | --page '?chat=' | --text '...' | --selector '...'
$P reload
$P pages ; $P focus auto | <index> | <url-substring>
$P net [--since N] [--limit 40] ; $P strata ; $P verify ; $P metrics
```

Parameter details, flag meanings and evidence structure: [references/commands.md](references/commands.md).
Tool upgrade procedure and fixtures: [references/upgrading.md](references/upgrading.md).