---
name: sim-engine-input
description: Sim engine input must be produced and forced into structure by the agent. Use when wiring player intent, GM tags, proposed facts, A5, or the LLM–sim boundary. Sim accepts no free text, no GM prose, and no regex results over natural language.
---

# Sim engine input

Read [natural-language-processing](../natural-language-processing/SKILL.md) first.

Sim engine input must be produced and forced into structure by the agent (data driven).

## Contract

```
player prose (free)
  → agent understands intent
  → structured proposal: action type + parameters
  → engine checks schema, permissions, rules
  → write or refuse
  → narration per receipt
```

Sim only accepts objects that already have a schema. Example required fields vary by action: `action`, `itemId` or a declared name, `amount`, `coin`, `placeId`, `originRef`. A free-form name in prose is not an id.

## Who may produce input

| Source | Allowed into sim? |
|---|---|
| Agent/GM emitting a tag, tool, or JSON schema | Yes, after validation |
| UI Travel, action buttons, schema-validated APIs | Yes, after validation |
| Player's Vietnamese sentence | No. The agent must convert it into a proposal |
| GM prose | No. Prose is not a command |
| Regex/keywords over player sentence or GM prose | No |
| A5 fact extraction at scene boundary | Only when the agent emits a structured `FactProposal` with `originRef`. Not regex over the scene log |

The player may type freely. That is input to the agent, not to the sim.

## What the engine does

- Validate schema.
- Match stable ids. On duplicate names, refuse; do not guess.
- Check permissions, wallet, place, time, game rules.
- Write once or refuse with a receipt.
- Never read prose to "fix up" a missing proposal.

## What the agent does

- Read the player's text and the projected state.
- Pick an action from the valid list when A4 provides a menu.
- Emit a proposal with full arguments, or an explicit, readable refusal proposal when arguments are missing.
- Do not narrate completion before the receipt on paths where the design requires the machine to answer first. The current Marinara path still narrates first; that remains open and is not fixed with regex.

## Verification

The player types Vietnamese to travel, act, eat, pay. The sim receives a structured proposal, or the player can read why the action did not happen. Changing the wording for the same action yields the same proposal type. A fixture matching one sample sentence is not enough. The Strata path must close the loop. When editing prompt, context, or the boundary, load [llm-state-machine](../llm-state-machine/SKILL.md) and run the LLM before reporting done.

## Still open on main

The LLM–sim boundary is not closed. The regex compiler is not accepted. Starting bag, two clocks, A5, travel by text, and a single `pay`/`buy` on Strata are still open. This skill holds the contract; it does not implement when the project owner only assigned writing the lesson and skill.
