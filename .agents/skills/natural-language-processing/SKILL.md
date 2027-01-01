---
name: natural-language-processing
description: Natural language processing and LLM prose in Studio. Use when defining regex, keywords, or heuristics over player text or GM prose; when designing sim engine input, the LLM–sim boundary, tags, tools, or JSON schema; or when a brief assigns intent compilation. Regex is only valid for fixed patterns. LLM prose cannot be parsed with regex. Sim engine input must be produced and forced into structure by the agent.
---

# Natural language processing

Read this skill before writing a reader for player text, a reader for GM prose, or sim input. Lessons at 021 and 020. Research source at [references/research.md](references/research.md).

Project owner's decision:

> Using regex on natural language is only valid for fixed patterns.
> LLM-generated text cannot be parsed with regex.
> Sim engine input must be produced and forced into structure by the agent (data driven).

## Rules

1. Regex reads only machine-defined patterns: tags `[inventory:]`, `[place:]`, `[world:]`, `ENGINE REFUSED` lines, JSON already under schema, declared grammar.
2. Player Vietnamese sentences and LLM prose are not fixed patterns. Do not use regex, word lists, or word-count heuristics to understand intent or to extract commands from prose.
3. The agent understands natural language. The agent emits structured proposals: tags, tool calls, or JSON under schema. The machine checks schema, permissions, and game rules, then writes or refuses.
4. Sim engine input accepts no free text. It accepts no GM prose. It accepts no regex results over player text.
5. Narration keeps its prose. The ledger channel is forced into structure. Schema guarantees shape. Truth, quantities, permissions, and game rules are checked by the engine.

## Choose a sub-skill

| Task | Skill |
|---|---|
| Reading tags, logs, JSON, declared grammar | [regex-fixed-patterns](../regex-fixed-patterns/SKILL.md) |
| Forcing an agent to emit a proposal under schema, tool, or `json_schema` | [agent-structured-output](../agent-structured-output/SKILL.md) |
| Connecting player intent or a GM proposal into sim | [sim-engine-input](../sim-engine-input/SKILL.md) |
| Editing prompt, context, or checking the boundary with a real LLM | [llm-state-machine](../llm-state-machine/SKILL.md) |

Sub-skill index: [index.md](index.md).

## Forbidden

- A regex/keyword compiler over player Vietnamese text that attaches tags to the GM reply.
- Regex extracting money, item names, place names, or travel/act/eat/pay intent from GM prose or player sentences.
- Adding sentence patterns to match the previous reply chain and treating the boundary as closed.
- Taking a fake provider fixture where GM emits no tag as proof the agent understood intent.
- Reporting prompt or context as correct without running a real LLM. Load [llm-state-machine](../llm-state-machine/SKILL.md).
- Blaming "model lacks knowledge" when the brief banned agent calls and demanded a deterministic function over free text.

## What this skill does not do

It does not replace [architecture-thinking](../architecture-thinking/SKILL.md) when concluding a cause. It does not change the LLM–sim contract on main on its own. It does not accept a regex compiler. When only asked for a cause or assigned to write a lesson, stop at that scope.
