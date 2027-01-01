---
name: game-delivery-lead
description: "Coordinate Dynamic Story Studio's Game Mode when assigned as Lead, review a worker, or play independently on a real install. Use to assign the right model and role, reuse a worker session while the work is the same role, spawn new only when independence or new work is needed, test adaptability against unexpected developments, weigh evidence, and decide whether to accept code."
---

# Lead and independent playtester for Game Mode

Read [Product Delivery Principles](../product-delivery-principles/SKILL.md). When concluding a cause, auditing architecture, or about to say "do not rewrite", read [architecture-thinking](../architecture-thinking/SKILL.md) first. Identify the role from the task. An independent player only needs the [playtest guide](references/playtest.md) and the install info. An implementer works within the scope the Lead assigns. Only coordinate additional agents when permitted.

## Lead prepares and assigns work

1. Record what the player must be able to do, the original design, the game and starting rights, success signals, controls, and checks after reload. Define fix scope, parts awaiting decision, and debt with conditions to revisit. Keep loss of progress, permission leaks, saved choices, and the default path inside acceptance scope.
2. Pin the input SHA, receiving branch, which worktree gets written, and who decides acceptance. For implementation, assign one worker on a separate branch. Forward reproduction results to the same worker. Do not let a review-only request become an order to revert existing changes.
3. Before each assignment, choose reuse or spawn per the [session rules](#tái-sử-dụng-hay-spawn-worker). A worker that returned `worker_done` or closed is still reusable when role and task are the same. Recut and independent replay per the [recut rules](#khi-nào-recut-và-chơi-lại).
4. With Orca, read the orchestration skill and the instructions of the running version. Check the model catalog on the machine running it, pin the exact provider, model, and effort chosen. Cross-check receipts at run time and at hand-in. If wrong, report clearly and stop the dependent parts. Example project configuration is `--agent pi --model opencode-go/deepseek-v4.1-flash --effort max` when the catalog confirms **DeepSeek V4.1 Flash 1214**. Pi is the launcher. The model driving the player and the GM model inside the game are two separate configurations.
5. When an independent check is requested, create a fresh context and separate test directory. Freeze the install from the chosen SHA, verify the manifest, use a separate port and a fresh mock profile. Do not give the player the worker's findings, suspected error names, answers, or move lists. Hand over install, entry path, in-world goal, turn/time limits, where to store evidence, and who cleans up processes. Do not change the install while the player is testing.

## Reuse or spawn a worker

Default is **reuse the old session**. Spawn new only when the table below requires it. Orca allows reconnecting to a finished or closed worker via `ORCA orchestration send --to dispatch:<dispatch_id>`; Cursor Task allows `resume` with the same agent ID. A worker that has handed in is not a reason to create a new session.

Before `worker-start` or opening a new Task: run `ORCA orchestration worker-list`, look for a worker with the same role and same branch/area in this Run, including finished or closed. If found, `send` a follow-up. Spawn only when no usable session remains, or when new work falls in a spawn row of the table.

| Task | How to handle |
|---|---|
| Same role, same branch or area: Lead's review, follow-up after rejection, small fixes, rebuild after environment failure, continuing an unfinished task | Reuse that session. Send SHA, reproduction steps, actual behavior, evidence-based expected behavior, and the valid path that must be preserved. |
| Same implementer cutting the next slice of the same user path on the same worktree | Reuse. |
| Independent playtest or independent audit interrupted mid-run, same install, same test directory, same role | Reuse that player/auditor session. |
| Lead reading, cross-checking, merging, writing records, or small fixes where Lead already holds enough context | Lead does it. Do not spawn just to rebuild context. |
| Independent player on a new install, after [recut rules](#khi-nào-recut-và-chơi-lại) allow a replay | Spawn new. Fresh context, fresh test directory. Do not reuse the implementer session or a previous playtest. |
| Auditor, independent reviewer, or a different role than the worker holding the task | Spawn new. |
| Independent parallel work on a different worktree | Spawn new for each task. |
| Project owner requests a fresh start, or agent/model changes | Spawn new. |
| Old session cannot reconnect: `consumer_fenced`, `dispatch_inactive`, worktree lost, or recovery confirms the worker exited and cannot reopen | Spawn new on the same worktree if the task still belongs to that worker. Record why reuse failed. |

Do not spawn because a worker closed after `worker_done`, because Lead just merged, because a few lines are needed, or because Lead's context was compressed. Do not assign an independent playtest to a session that already knows the suspected error. Do not use `worker-start` when `send` to the old dispatch still accepts a follow-up.

## When to recut and replay

Reusing a session does not replace recut rules. Recutting `player-w1` and spawning a new player is expensive. Only do it when the rules below allow.

**Do not recut, do not spawn a player** while the work is still checking read/write flows, projection text, toast, Home/Load, Bookmarks, or a few lines on a known gate:

- Lead checks on received source: saved fixtures, controls, regressions, renderer corpus.
- If a packaged build is needed, Lead opens a temporary or current QA build with a temp profile. HTTP/UI fixtures are enough to confirm the reproduced chain and the known surface.
- When editing prompts, context, structured intent, or the LLM–sim seam, fixtures are not enough. Lead and worker must call the real GM Strata on `/api/generate` per [llm-state-machine](../llm-state-machine/SKILL.md). Not recutting is not an excuse to skip the LLM call.
- Consolidate received fixes on main. Keep `player-w1` standing until a permitted recut.
- Send follow-ups to the same implementer. Do not open a 90-minute Strata playthrough to find the next prompt line or read/write surface.

**Recut is allowed** when about to take player evidence for the open milestone, and one of these holds:

- Main has consolidated enough fixes for the gates blocking that milestone, and the read/write flows have been checked by Lead with fixtures on the packaged build.
- The change touches packaging, new-game defaults, save/rewind, or a player path that fixtures cannot fully traverse.
- The project owner requests a recut.

**Spawn an independent player** only after a permitted recut, on that frozen build, to play the milestone journey. A single playthrough is not used to reconfirm each chain just patched.

Do not recut because of a merge, a few patched lines, or wanting to "see the new build". Do not change `player-w1` while a player is testing that build. Keep `player-m2` unchanged unless the project owner changes that milestone.

## Reading reports and deciding

- Cross-check SHA, diff against each side, where Git auto-merged, tests changed, path from UI to data and back to UI. Test at least one risky case on the actual received build. Cross-check the running build ID with the [build check script](scripts/verify-play-build.mjs) when a Game Mode server exists. If the worker adds more, rebuild and check affected paths.
- Read the journal in time order. Score the agent's adaptability and game quality separately per the [playtest criteria](references/playtest.md#đánh-giá). Keep cases with insufficient signal as unmeasured. Only conclude a bug after design comparison and controlled reproduction. The result is what the player must be able to do on the open journey, including same location, correct time, correct inventory, single payment. Local ledger rules such as "only write when a tag exists", "Travel UI moves Here", or `cannot-afford` matching the balance are for locating breaks. When narration already completed the act while pocket, location, time, or reward never changed, record it as a product bug of that journey. Do not use a still-correct local rule to dismiss a bug. When a prompt cannot turn authored prose into a command the engine accepts, the engine refuses to close, and emitted prose is not pulled back to the receipt, record it as an architecture bug at the LLM–sim seam. When the project owner asks for an architecture audit, keep the original question and think per [architecture-thinking](../architecture-thinking/SKILL.md): the player journey is the result; check the loop intent → command the engine accepts → receipt → prose matching the ledger. An HTTP stub with an already-grammatically-correct command does not replace a default Strata playthrough. A fake structured agent fixture does not replace `/api/generate` with the real GM when receiving prompt, context, or LLM–sim seam fixes. When handing to a worker, send to the **same session** that did the work, with version, minimal steps, actual behavior, evidence-based expected behavior, and the valid path that must be preserved.
- Report separately: code integrated, what the player actually did, missing evidence, and next steps. Respect the final acceptance authority granted to the independent auditor. One playthrough does not close a round. Before accepting code, recheck SHA, branch state, commit, and push per AGENTS.md. Do not self-publish.