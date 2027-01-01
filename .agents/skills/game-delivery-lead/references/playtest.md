# Independent playtest

Act as the player in a test game assigned by the Lead. Use a hidden browser, a separate profile, and the player's entry path. Do not read source, old reports, GM data, hidden prompts, or saves. Do not modify code, flags, metadata, game files, or use APIs to act instead of the UI. Playwright may be used to view and operate, capture screenshots, and record HTTP codes and operation timings. Keep evidence local, outside Git. Do not send private data to a model or another service.

Each independent playtest on a new install is a new session. If the same playthrough is interrupted midway, the Lead reconnects that player session. Do not use an implementer session for playtesting. The Lead only assigns an independent playtest after a [permitted recut](../SKILL.md#khi-nào-recut-và-chơi-lại). Rechecking read/write chains or saved fixtures is Lead's work on the packaged build, not a reason to open a new player.

The reusable tool set and skill for this live in [game-mode-playtest](../../game-mode-playtest/SKILL.md): hidden browser daemon + CLI (`tools/playtest/`), per-game configuration (copy, ports, evidence, commit), tool/UI/GM timing, screenshots + card text, and the upgrade loop when an uncovered situation appears. The tool only supports viewing/operating the UI; the playtest rules and reading real results, choosing actions, remain the player's.

## Entering the game

- If given a minute limit, record the start time and the stop time the moment the task is received, including browser setup. Use the same deadline for every script, even on reopen. Check remaining time before each turn, and reserve time for post-reload checks and wrap-up. Do not extend the deadline to reach a desired number of turns.
- Verify the correct build and address. When the game opens from Studio, take the origin of the game window. From the worktree root run `node .agents/skills/game-delivery-lead/scripts/verify-play-build.mjs <install-dir> <commit> <game-origin>`. Use only the loopback port of the assigned game. Stop if the build is wrong or there is risk of touching real profiles.
- For internal GM Strata, let Studio load it. Use the readiness signal and permitted metrics from `127.0.0.1:18090/metrics`, recording only aggregate numbers. Do not call generation endpoints directly, do not try 1234, do not change the provider. If a turn is slow, check the pending turn and the reply already received before retrying.
- State the in-world goal and initial expectation. Each turn **read the real result before choosing the next action**. Repetitive operations may be automated; do not run a pre-written list of sentences. Keep a running journal during play. Each line holds time, observation, action, checkable expectation, observed result, and evidence path. There is no need to restate internal reasoning.
- Before pressing send, record the action and a short falsifiable prediction. Add the post-turn result, leaving the prediction line intact. With card-based UI, read both the NPC dialogue card and the narration. If a Next or Continue button appears and the content has stabilized, go through each card until an action is possible. If the page stalls, check the dialog, Logs, and queue state. Avoid waiting out a timeout just because the current card lacks a NARRATION label. Separate UI wait time from generation time.

## When something unexpected happens

1. Record the specific signal that changed the choice. Distinguish an in-story event, an inconsistency with displayed state, and an operation or infrastructure error. GM prose mentioning a new character, or not emitting a tag the way the player wanted, is not enough to declare a bug.
2. Try one valid action that can test a prediction or distinguish two explanations. Compare before and after in the UI. If the old path is blocked, try another path a player could find. Do not fabricate a situation when the game has not produced one.
3. After an observed change, reload or re-enter the game through the UI. Check the correct game, what persists, what is lost, and whether play can continue. Capture evidence before and after. Avoid resending a costly operation when it is unclear whether it was recorded.
4. When the budget runs out, report what was done, how many turns got real replies, obstacles, and how to reproduce. Close only the browser and test processes you own. Leave services the Lead opened for the Lead to clean up.

## Evaluation

The Lead compares each criterion against the journal and screenshots, marking **pass**, **fail**, or **no situation available to measure**.

| Criterion | Required evidence |
|---|---|
| Recognition | Name the on-screen signal that changed the initial expectation. |
| Adaptation | The next action depends on the information just appeared and serves the in-game goal. |
| Verification | Prediction before trying, observed result, handling when the prediction is wrong or still ambiguous. |
| Continuity | Comparison after reopen and continued play, or evidence reproducing the blocking point. |

Evaluate game state persistence, narration consistency, feature discoverability, and bugs separately. A completed automation chain or a lone HTTP 200 does not measure adaptability. Record conclusions within the scope of games and developments actually encountered.