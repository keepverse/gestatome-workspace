---
name: agent-structured-output
description: Force an agent or LLM to emit structured proposals via schema, tool call, tag, or json_schema. Use when the LLM must write machine-readable data, when choosing structured outputs, or when intending to parse LLM prose. Schema guarantees shape; the engine still enforces rules.
---

# Agent emitting structured data

Read [natural-language-processing](../natural-language-processing/SKILL.md) first.

LLM prose cannot be handled by regex. The agent understands language. The agent emits structured proposals. The machine checks them.

## Separate the two channels

| Channel | Form | Who reads |
|---|---|---|
| Narration | Free prose | Player |
| Ledger proposal | Tag, tool call, or JSON per schema | Engine |

Tam et al. (*Let Me Speak Freely?*) measured: forcing the whole reply into JSON reduces reasoning. Keep narration as prose. Force the ledger channel.

## How to force

Choose the path the engine accepts:

1. **Declared tag** — Marinara Game Mode currently reads `[inventory:]`, `[place:]`, `[world:]`. A tag is a fixed pattern. The agent must emit the tag. The machine must not guess a tag from prose.
2. **Strict tool / function calling** — parameter schema, `additionalProperties: false`. OpenAI and Anthropic enforce arguments against the schema when strict is enabled.
3. **`response_format` `json_schema`** — Strata `tools/strata/engine.py` takes this path. Native `tools` on Strata are currently rejected. That limitation does not open a path for free-form regex. Use `json_schema` or a declared textual tag.
4. **Generation-time grammar** — llama.cpp GBNF / JSON Schema token mask. The prompt must still describe the fields. The client still validates because schema features may be silently unsupported.

JSON mode only guarantees valid JSON. It does not replace strict `json_schema`.

## After receiving the proposal

1. Validate schema. If the shape is wrong, reject; do not repair it with regex over prose.
2. Check permissions, stable IDs, balances, locations, game rules. Schema does not do this.
3. Write or reject. Narration follows the receipt. 00 §9: no rework loop in the same turn.
4. A4: provide the valid list for the agent to choose from, instead of letting it invent and then having the machine catch errors.

## Do not

- Prompt "please return JSON" then regex out fields from prose.
- Post-process LLM prose with word lists.
- Treat a schema that passed as a command already correct under game rules.
- Call the model a second time in the same turn to rewrite prose to match the ledger, unless a new design is approved by the project owner. The current design forbids that loop.
- Treat a fake `json_schema` fixture as proof a real model emitted the proposal correctly. Test with a real LLM per [llm-state-machine](../llm-state-machine/SKILL.md).