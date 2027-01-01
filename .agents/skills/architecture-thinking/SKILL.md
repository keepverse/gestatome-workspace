---
name: architecture-thinking
description: Keep architecture thinking as the full user loop completed, before concluding a cause, auditing, SOLID, "do not rewrite", or blaming GM/LLM. Use when a failure repeats, the default path slips despite green stubs, a local rule still holds, design is written but code is not running, or the question is being narrowed to the symptom of the last attempt. Read the thinking-error index in index.md.
---

# Architecture thinking

Read the [thinking-error index](index.md) when you need to match a situation to the right error. This skill holds the way of thinking. Process for delegating work, recutting, and spawning lives in other skills; doing the process correctly still allows thinking wrongly.

The project owner stated: this is a failure in the way of thinking. Wrong thinking is more dangerous than wrong process, because the agent still "does all the steps" while the conclusion was skewed from the start.

## Architecture is the loop the user completes

For Studio and Game Mode, architecture is running when a user completes one task on the default path:

intent → data the system receives → receipt → result the user sees matches state

Authority tables, four-authority diagrams, SOLID, module names, or the phrase "LLM proposes, engine writes" describe authority. They do not prove the loop has closed.

Understanding architecture means predicting what happens when a player pays, travels, receives an item, or gets refused on the default board. Reading the right class names is not enough.

## Before concluding

Answer all six questions. If any lacks evidence, the conclusion is not allowed to close.

1. Is the question being answered the one that was asked?
2. Is the object under examination the user loop, or a gate that just hurt in the last attempt?
3. Does the evidence run the whole loop on the default path, or only one gate / stub / local rule?
4. Is this part written in the design, or running in the code on the build the player receives?
5. When the loop breaks, is responsibility being pushed onto the GM, the player, or the test data?
6. Has the "do not rewrite" / "core is correct" conclusion been reopened when new evidence arrived?

If the original question is architecture, audit, recurring cause, or SOLID forcing a rewrite: keep that question until the default loop has been tested. The symptom of the last playthrough is a lead, not the definition of the question.

## Way of thinking

- Take the task the user must be able to do as the unit of understanding. Journey, checklist, and the result they see stand before internal invariants.
- One gate passing only proves that gate. `serializeInventoryTag` recording `refused`, Travel UI moving Here, an HTTP stub `pay` returning `ok` when the command already has correct grammar: each is a gate. They do not replace a default playthrough.
- Local rules are for locating the break. `cannot-afford` matching the balance, "only write when a tag exists", "GM did not emit a tag": those explain one step. They do not refute a bug when the narration already completed the act while pocket, location, time, or reward never changed.
- Approved design is intent. A design section marked "not yet installed" is an open hole. Seeing H3, `prose`, A5, or the loop `X → L` in a document does not mean the loop is running.
- Substitute evidence must be named correctly. A stub with a perfect command proves the engine writes when input is already a command. It bypasses the point where authored intent is compiled into a command.
- When the loop breaks, ask the contract: does the system turn user intent into data it accepts; is a refusal narrated back; does emitted prose get pulled back to the receipt. Blaming the GM for a missing tag closes the question too early.
- Regex on natural language is only valid for fixed patterns. LLM prose cannot be parsed with regex. Sim input is created and forced into structure by the agent. Details in [natural-language-processing](../natural-language-processing/SKILL.md).
- Prompt and context can only be checked when a real LLM runs. A green fixture does not prove the model read state correctly or narrated to match the ledger. Details in [llm-state-machine](../llm-state-machine/SKILL.md).
- A conclusion already locked must reopen when the default path keeps slipping. New evidence must not be stuffed into the old conclusion.

## When writing a brief, audit, or conclusion

Keep the original question in the brief. Do not pre-load "no rewrite", "only patch the read gate", or the Lead's hypothesis as the permitted scope. A worker asked to verify, with the answer already carried in, has not started an investigation.

An architecture audit tests the default loop. Read gates, toast, stripper, Bookmarks are different work; they may be correct while the loop still breaks.

The result is what the user receives. Worker reports, self-set tests, and HTTP with a fake provider are parts.

## Case that happened

On 2026-12-25, after replay-4, the project owner asked whether the recurring failure was architecture or implementation, then asked whether SOLID forced a rewrite. The Lead answered from leaked machine text, Home after Load, silent toast. Conclusion: do not rewrite the four authorities; close T/P/R. The design brief carried that conclusion. Replay-5 and replay-6 still had no Strata payment. The project owner had to point at the LLM–sim seam.

The thinking chain had skewed:

- The architecture question got swapped for the read-gate question.
- The four-authority table got read as proof the architecture was running.
- Stubs and ledger rules got taken as a closed loop.
- The design wrote the refusal loop without code; the audit did not use that as a test.
- "No rewrite" got locked before survey, then held through the Strata slips.

Details: lesson 018, lesson 019, the seam.

## What this skill does not do

It does not replace [product-delivery-principles](../product-delivery-principles/SKILL.md) on delivery. It does not replace [game-delivery-lead](../game-delivery-lead/SKILL.md) on delegation. It does not change the LLM–sim contract on its own. When only asked for a cause, answer with evidence and stop at that scope.