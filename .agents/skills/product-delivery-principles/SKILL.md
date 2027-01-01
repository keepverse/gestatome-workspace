---
name: product-delivery-principles
description: Plan, implement, review integration, and accept features of Dynamic Story Studio and its forks by the result the user receives. Use when assessing completeness, default configuration, how users find a feature, the real run path, unwired code, regressions after merge, or delivery evidence.
---

# Product Delivery Principles

A Lead takes one requirement through until the right user can find, use, and receive the result in the product. Grounded in the [project rules](../../../AGENTS.md) and the project owner's latest requirements. When concluding a cause, auditing architecture, or about to say "do not rewrite", read [architecture-thinking](../architecture-thinking/SKILL.md) first. Wrong thinking is more dangerous than wrong process.

## 1. Define scope and result

- If asked for a cause, answer with evidence. If only planning, write the work and acceptance criteria in future tense. If only reviewing, report findings and limits. Do not turn these requests into implementation on your own.
- When assigned to complete a feature, follow through to the final user path within the allowed scope. When a missing connection is found, reproduce, fix, and recheck. When blocked, record the specific obstacle, keep the item open, and continue independent work.
- Compare the original requirement, approved design, baseline behavior, and code history before concluding. Separate reproduced bug, hypothesis, experience note, and change proposal. Do not use a freshly written test as the sole source of product rules. Acceptance is the result the user must receive. Internal rules still holding are not enough to reject a bug when the user's real path slips. When asked about architecture, keep the original question and check the full user loop per [architecture-thinking](../architecture-thinking/SKILL.md).

Write one acceptance sentence per independent result. A usable template: "With **role and initial condition**, the user finds the **entry point**, does **specific work**, receives **observable result**, and verifies by **next action**."

## 2. Split work along the user's path

1. Connect each requirement to entry point, decision point, required data, write/compute location, reader, and result. State which parts are reused from base and which are fork additions. Tie technical work to the corresponding product goal.
2. Trace backward from UI, tools, routes, queues, background tasks, and dynamically registered modules to the action that actually activates them. Check packaging and startup too. If no static reference is found, check the dynamic load path before concluding.
3. Define how the user learns the feature exists, uses it first, and finds it again after skipping guidance. For background features, point to the observable impact through choice, narration, state, or work result. Do not force a new button for every function.
4. When splitting work across people, record who connects the parts and who verifies on the same build. The Lead reviews evidence, checks the seams, and confirms the main path. Do not add up completed modules to claim the product is done.
5. When handing work to the same role and same area, reuse the agent session that did that work, even if it has reported or closed. Spawn a new session for independent verification, a different role, parallel work, when the project owner asks to start fresh, or when the old session cannot connect. Game Mode details at [game-delivery-lead](../game-delivery-lead/SKILL.md#tái-sử-dụng-hay-spawn-worker).
6. Recut the test build only when about to gather player evidence for the open milestone. For read/write flow fixes or a few lines in a known path, the Lead checks fixtures on source and the current package. Do not recut and spawn a new player after every merge. Details at [game-delivery-lead](../game-delivery-lead/SKILL.md#khi-nào-recut-và-chơi-lại).

## 3. Check the default path first

- Use the build and startup path intended for users. Record the version being served, data source, account or role, and configuration actually received before the first customization. Check the upgrade path when configuration, data, or cache changes.
- Game Mode must provide the fork's full feature set by default on new games. Check both the Studio and Marinara paths, package load timing, simulation milestone, and first narration turn. Compare missing configuration against an explicit opt-out. Do not change choices on old games.
- For features needing a situation, provide available data or a creation path through the product. Play to that situation. When no chance to try arises, record it as unchecked and add the situation. Keep read rights, edit rights, content conditions, and cost confirmation per design.
- Experiment flags may isolate a cause on a control build. Return to the full default configuration and recheck when features run together. Do not shrink scope on your own when there is a bug, increased latency, or missing data.

## 4. Prove the product does the work itself

| Check point | Evidence needed |
|---|---|
| Activation | The user goes from a supported screen, command, or event to the real handler on the running build |
| Decision | Input, permissions, conditions, reason for accept or refuse. When empty, separate no data, read error, permission filtering, and no call site |
| Result | Compare before and after, receipt if any, consumer, and consequence the user sees. For read-only features, check source and displayed result |
| Durability | When state exists, try reopen, resend, change session or branch per risk. Do not duplicate cost or move data to the wrong role |
| Control | Change one condition. Confirm valid behavior still runs and rejected cases are handled correctly. Keep a regression case sensitive to lost connections |

**Detect tests that replace the product.** List the steps a test performs by enabling flags, injecting data, calling APIs directly, using elevated permissions, or mocking responses. Check whether the application performs each step that is its responsibility. For features requested through CLI or API, use that exact interface and check the result at the receiver. For UI experiences, try from the UI. When editing prompt, context, the LLM–sim boundary, or structured intent, a real LLM run on the default generate path is mandatory; record the real run result and missing metrics separately. A fake fixture does not replace that run. Details at [llm-state-machine](../llm-state-machine/SKILL.md).

Example: sending data straight to FACT then reading it back proves only the write location and reader. To accept GM prose entering the world, play to the turn or scene boundary, see the application deliver a sourced proposal to the write location on its own, and check the consequence when returning. A reader who does not know the fact may not see it even though the simulation used it correctly.

## 5. Decide status and report

Record in the TODO, journal, or current work record. Use the highest level with evidence for **each result**.

| Status | Limit of conclusion |
|---|---|
| Planned | Requirement, criteria, and check method exist; behavior not confirmed |
| Implemented | Code and corresponding tests exist; cross-cutting evidence still missing |
| Integration checked | Real path run in the stated environment. Record separately what is unconfirmed on the distributed build |
| Delivered | Confirmed the user finds it, uses it from default, receives the correct result, and can recheck on the actual build |

When there is a bug, missing release permission, skipped test, or only a local build, state the last step checked and the remainder. Do not release or send data out on your own to change status. Close the parent item only when every child result has evidence. If an old conclusion turns out wrong, fix both status and related evidence.

**Keep the report short**: requirement and role, build and configuration, reproduction steps, observed result, control case, evidence links, open parts, and recovery if at risk. Do not put keys, private prompts, or real game data into Git.

For G28 specifically, use the delivery criteria, the action checklist, and the evidence template. Pick the section matching the current work.
