---
name: llm-state-machine
description: Guide for LLM working with a state machine via prompt engineering, context engineering, and real LLM verification. Use when editing GM prompts, context, the LLM–sim boundary, structured intent, narration per receipt, or when about to take a fixture/fake agent as proof prompt and context are correct. Forces a real LLM run. Editing prompt/context without running the LLM is meaningless.
---

# LLM and state machine

Read [natural-language-processing](../natural-language-processing/SKILL.md) before touching player text, LLM prose, or sim input. Read [architecture-thinking](../architecture-thinking/SKILL.md) before concluding the architecture runs.

Project owner's decision:

> for this kind of edit and test, force the agent to run the LLM; otherwise the edit is meaningless
> to test whether this architecture works, apply AI engineering to verification like prompt engineering
> context engineering
> etc. — update the skill set to guide agents on how LLMs and state machines work together
> it is fixing bugs but never running an LLM test — how can it verify prompt and context are correct?

## LLM is not a state machine

The state machine holds truth: location, time, bag, prices, travel minutes, receipts. The LLM reads context then proposes actions and narrates meaning. The two do not substitute for each other.

```
player text
  → LLM reads prompt + projected context
  → structured proposal
  → engine validates and writes or refuses
  → this turn / next turn's context carries the receipt
  → LLM narrates per receipt
  → player reads projected narration, checks HUD
```

The engine computes balance, price, minutes, Here, time. The LLM does not sum the wallet on its own, does not set the clock on its own, does not add items outside the validated proposal. Sim input details in [sim-engine-input](../sim-engine-input/SKILL.md). Schema enforcement in [agent-structured-output](../agent-structured-output/SKILL.md).

## Prompt engineering

Prompt is instruction. Write at the right height: specific enough for the model to know the task, without stuffing if-else for every Vietnamese sentence.

- State the channel clearly: ledger proposal goes through schema/tag already declared; narration stays prose.
- Provide the valid list when A4 has a menu. Do not let the model invent ids for the machine to reject.
- Provide the engine receipt when state has changed. Do not teach the model to self-check the wallet or self-add time when the engine already computed.
- Keep the prompt head stable. Append new parts at the end. When changing the prompt, compare the actual prompt sent, not guess from source.
- Typical examples are used. Enumerating every wording variant is not: that is a regex campaign in disguise.

A written prompt is not a run prompt. The default LLM must be called and its output read.

## Context engineering

Context is the full token set the model sees while generating: system, projected history, HUD/state, A4 menu, receipts, `ENGINE REFUSED`, player text. Anthropic calls this the next step after prompt engineering: choose a small, high-signal token set each turn.

For Game Mode, each turn must answer:

1. What state does the model see: Here, time, bag, valid places?
2. Does the model see the previous turn's receipt or the freshly written one?
3. Does history still contain refused narration told as if done?
4. Is a prompt block so stuffed that the model copies `State:` / `Reminder:` / `MARKET:` into player-facing text?
5. Is context enough to narrate matching the ledger, or is the model guessing because the receipt is missing?

Context rot: a long window makes the model recall worse. Do not take "more rules stuffed into the prompt" as proof the model saw the right state.

## Two verification layers

| Layer | Proven | Not proven |
|---|---|---|
| Unit / fixture / fake structured agent | Parser, schema, engine writes when input is already a command, fixed tag stripping | Model understands player text; prompt correct; context sufficient; narration matches ledger |
| Real LLM call on the default generate path | Proposal, receipt, projected narration, HUD in the same turn | The build the player receives, unless recut/playtested at a milestone |

A fixture injecting an answer or fake narrative is not prompt verification. A mock checks the pipe. Model behavior only appears when the real model runs.

Do not recut `player-w1` and do not open a 90-minute playthrough just to replace one LLM generate on source. Recut still follows [recut rules](../game-delivery-lead/SKILL.md#when-to-recut-and-replay). Banning recut is not an excuse to skip calling the LLM.

## Forcing a real LLM run

When a change falls into any of these, a real LLM run is mandatory before reporting done, before accepting code, and before writing "prompt/context correct":

- GM prompt, reminder format, A4 menu, structured intent, TypeSafe fallback
- context: history, HUD projected into prompt, receipts, `ENGINE REFUSED`
- LLM–sim boundary, narration per receipt, narrative tag stripping
- model, `response_format`, generate path change

Studio Game Mode default: Strata `http://127.0.0.1:18090/v1`, model `strata-kerberos`. Port 1234 is LM Studio, do not call. Read `/metrics` first: `managed`, `loaded`, `engine.max_context`, queue. Loading in strata-poly and docs/strata-session.md.

Minimum path on source:

1. Build the game package of the worktree being edited.
2. Create a fixture run or default run. Note patched flags, e.g. F2.
3. `POST /api/generate` with real GM Strata, Studio default connection.
4. Walk the open journey tasks: do, return, ask, travel. Change wording for the same task at least once while testing intent understanding.
5. Per turn record: structured proposal if present, saved tag, bag/Here/time before-after, player-facing narration after projection, HUD.
6. Read the actual prompt sent when editing prompt or context. The prompt source file is not the sent prompt.

One passing sample does not settle a product rule. No sample run means no conclusion that prompt or context is correct.

If Strata cannot load, record the blocker and the unchecked part. Do not substitute a fake agent and report LLM verified.

## Grading one LLM turn

Grade outcome and player-facing text, not "the model seems to understand".

- Structured proposal of the right task type, or a readable refusal.
- Engine writes once or refuses with a receipt.
- Player-facing narration matches Here, time, bag. No early-morning scene when HUD shows night. No prompt leak.
- Question turn keeps the scene. No Correction of an action the player did not take.
- Control cases: valid sentence still runs; sentence that must be refused still refuses.

Do not regex GM prose to grade intent. Reading fixed tags, JSON schema, HUD, bag is allowed. Prose is read like a player reads it.

## Forbidden

- Reporting prompt/context correct after unit tests, fixtures, or a fake structured agent.
- Injecting a correct-answer narrative then using the injected sentence's player projection as Strata evidence.
- Editing the prompt without calling the LLM.
- Stuffing more rules into the prompt to dodge a generate run.
- Regex on player text or LLM prose to "stabilize" model output.
- Calling a second model in the same turn to rewrite prose, unless the project owner approves a new design.

## What this skill does not do

Does not replace independent playtesting on an install at a milestone. Does not change the LLM–sim contract on its own. Does not substitute tok/s for journey correctness. Strata performance in strata-poly.

Source: [references/research.md](references/research.md). Lesson: 022.