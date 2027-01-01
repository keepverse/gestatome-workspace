# Manual handling and harness upgrades for uncovered situations

Goal: an uncovered UI situation should cost **one** manual handling + upgrade; on the next playthrough the tool recognizes it and still keeps the manual handling path for unknown situations. Do not turn the harness into a move chooser, a bug judge, or a source/save/API reader.

## 1. During play: manual handling with evidence

When `look`/`wait --turn`/`advance` stops at an unfamiliar state, or you see the UI do something the flags do not reflect:

```sh
$P snap unknown-<what-is-happening>
$P look --full --all-actions          # or $P look --json > ... (full state)
$P pages                               # is the game window present?
```

1. Write to `evidence/journal.md`: timestamp, prior prediction, what was actually seen (text/buttons/labels), what the tool reported.
2. Continue with generic commands: `click --text '...'`, `click --role ... --name '...'`, `click --selector '...'`, `key Escape`, `type`, `scroll`, `reload`, `focus`.
3. Do not edit milestones/flags/save/metadata/game files; do not use `net`/fetch/curl to send actions; do not call generation endpoints; do not read Game Mode source.
4. If still blocked, save the `snap` + minimal reproduction steps, write "uncovered" clearly in the journal/report and (if possible) continue along another valid UI path.

After getting past it, record the **before/after** (image/text) and a short description of the UI mechanism: which element must be recognized, which button must be clicked, what signal to wait for.

## 2. Harness code map

| File | Role | What is usually changed |
|---|---|---|
| `tools/playtest/lib/inpage-runtime.js` | Runs in page: `collect()`, `quick()`, `waitForChange()`, `waitForTurn()` | New overlay/flag recognition, Next/Continue/Reveal button labels, panel/text extraction, wait conditions |
| `tools/playtest/daemon.mjs` | Hidden Playwright + RPC: `look/snap/click/type/select/key/scroll/reload/send/wait/advance/pages/focus/net/strata/verify` | New wait/click commands, `advance` semantics, timings/network/evidence logging, target page |
| `tools/playtest/playtest.mjs` | Thin CLI: arg parsing, render, `prepare/launch/start/down/metrics/verify` | New subcommands/options, result printing, metrics formatting |
| `tools/playtest/lib/config.mjs`, `util.mjs` | Per-run config, helpers | New config fields (rarely needed) |
| `tests/playtest-harness.test.mjs` | Config + runtime tests on hidden Edge with a synthetic DOM | Regression fixture for the situation just upgraded |
| `.agents/skills/game-mode-playtest/**` | Skill + docs | Usage/commands/limits updates |

Conventions:

- **Never** add HTTP calls into the game, never read localStorage/save/IndexedDB, never eval to mutate state. Runtime only reads the DOM currently shown; tools only click/type like a player.
- **Never** put choice selection / pre-written action sending / bug conclusions into the tool. `advance` may only click safe navigation cards; on overlay/choice/error it stops and reports.
- **Never** rely solely on fragile long Tailwind class selectors; prefer stable role/aria/text + existing `data-testid`, then fall back to class.
- Everything tied to a run lives in config; do not hard-code directory/port/commit into code.
- Real evidence (images/text from a run) is **not** committed to Git/test fixtures. Test fixtures use small synthetic DOMs without story/content; if a real snapshot must be kept, store it outside Git in `evidenceDir`.

## 3. 7-step upgrade cycle

1. **Reproduce**: keep `snap unknown-...`, record minimal steps and the expected DOM state (flags/buttons/text).
2. **Pick common coverage**: ask "what kind of situation is this?" — new overlay/dialog, localized button label, new panel/iframe, new send-button type, new card rendering, or a real game bug? Only add to the harness for a repeatable UI state; if it is a product bug, write it in the journal/report, do not "fix" it via the tool.
3. **Add a test fixture first** in `tests/playtest-harness.test.mjs`: a fake DOM simulating the situation (e.g. new dialog, differently labeled Next button, covered input, progress bar) and assert the expected behavior (`collect`, `quick`, `waitForTurn`, `waitForChange`). Tests use hidden Edge, no game server.
4. **Minimal code fix**:
   - Add flag/overlay recognition in `inpage-runtime.js` (e.g. extend `dialogElements`/`generatingInfo`/`navName`/`panelElement`), or add a field to `quick()`/`collect()`.
   - Add a branch in `daemon.mjs` if a new command is needed (e.g. `wait --for ...`, `advance` handling a different Reveal/Next step, `click` recognizing a new send button).
   - If adding a CLI command, update `HELP`, rendering in `playtest.mjs`, and `SKILL.md`/`commands.md`.
   - If editing `inpage-runtime.js`, bump `version` in `if (window.__pt && window.__pt.version === N) return;` and in `ensureRuntime()`/`window.__pt.version`, then `stop` + `start` the daemon to reload (old browser still has old runtime).
5. **Run tests**:
   ```sh
   node --test tests/playtest-harness.test.mjs
   ```
   Tests should be red before the fix (or at least reproducible via test) and green after.
6. **Retry the real situation via UI** on your copy: repeat the exact screen (or reopen the run/overlay), compare `snap` before/after, confirm the tool recognizes it and still does not decide on its own. If possible, replay the early part of a turn in a new run on the same install to check for regressions.
7. **Record and commit**: update journal/report (situation, before/after, test command), update skill/reference if usage changed. Commit only harness code/tests/docs (no images, machine config, run data). If the playthrough was limited and repo edits were not allowed, write "proposed upgrade" with a minimal fixture for the Lead/next person to apply.

## 4. Sample upgrade types

### A. New overlay/dialog or changed structure

If the overlay uses `role="dialog"`/`aria-modal` → `collect` already lists it; only add recognition if it has no role (e.g. an overlay with only `position:fixed` + z-index):

- Add a selector to `dialogElements()` (prefer `role`, `aria-modal`, semi-stable classes such as `data-*`/`mari-*`) or add an `overlayHints` in `quick()` (e.g. distinctive text) but test to avoid false positives on story text.
- Never auto-close a new overlay; the tool only reports. If it is a repeatable mechanical overlay (e.g. a harmless dismiss button), add a separate command the player calls (like `click --text`), **not** letting `advance`/`wait` click anything beyond Next/Reveal.

### B. Different button labels (new language, changed wording)

`NAV_LABELS` in `inpage-runtime.js` is the central place. Add the exact observed label; add a test fixture where that button is recognized as Next/Reveal/Return. Do not use fuzzy matching like "any button containing 'Continue'" because it can hit other buttons.

### C. New action-sending method (not composer/choice-card)

`send` is for the composer only; `click` auto-detects `quickBefore.generating` changing to `generating` to start turn tracking. If a new send button changes the DOM into the generating state slower than 120 ms, increase/add the wait condition in `handlerClick` (e.g. wait until `quick().generating` or panel/choices change within 1–2 s), then add the corresponding actionFile. Always keep the `quickBefore` baseline so `wait --turn` knows the content changed.

### D. New panel/card rendering needing text extraction

`panelElement()` currently takes `[data-component="GameNarration.ActivePanel"]`. If the new UI wraps differently, add a stable fallback (e.g. `[data-game-section="..."]`) and test that `panelText` still strips button labels/input. Do not put the whole body (including menus) into panel text.

### E. Other wait states

Add to `wait --for` in `handlerWait` a clear DOM condition (text/selector/input/change/page/turn) instead of making the player write a script. Record `uiWaitMs` into `timing` so `metrics` splits wait types correctly. If it is GM/stream waiting, update `waitForTurn` and test the timeline; do not skip reading the result.

## 5. Limits to keep in every upgrade

- The tool **does not** prove bugs, score the game, choose actions, or write scripts. Conclusions and moves belong to the player.
- The tool **does not** read source/save/prompt/GM data. `net`/`strata`/`verify` are only aggregate observation/ID checks as the rules allow.
- The tool **does not** replace reading images/text: `advance` saves and prints card text + images; the player still reads them.
- The tool **does not** write to the original install or other people's copies; it only runs on the current config's `releaseDir`, separate profile, separate port.
- If an old claim in skill/docs turns out wrong (e.g. the tool thought an Interrupt button = generating), fix code, tests, and wording together.