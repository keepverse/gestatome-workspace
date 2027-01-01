---
name: regex-fixed-patterns
description: Use regex only on fixed patterns defined by the machine. Use when reading GM tags, ENGINE REFUSED lines, JSON already under schema, machine logs, or declared grammar. Do not use when the input is player prose or LLM prose.
---

# Regex on fixed patterns

Read [natural-language-processing](../natural-language-processing/SKILL.md) first.

Using regex on natural language is only valid for fixed patterns. LLM-generated text cannot be parsed with regex.

## Fixed patterns

Regex is allowed only when all three hold:

1. The system author defined the syntax before the string appears.
2. The set of valid strings is closed: tags, schema, grammar, machine logs.
3. Strings that violate syntax are rejected or dropped, not interpreted.

Correct examples in Game Mode:

- `[inventory: action="pay" …]`
- `[place: …]`, `[map_update: …]`, `[world: days=…]`
- `ENGINE REFUSED …` lines
- JSON already validated by `json_schema`

Incorrect examples:

- `I'm walking toward Aunt Tu's eatery, greeting the owner…`
- GM prose "Aunt Tu took five coins then served pho"
- Any free-form Vietnamese question about price, dish, or job

## Method

1. Identify the source of the string. If the machine or an agent forced it under schema, parsing is allowed. If a person or LLM wrote it freely, stop and route to [agent-structured-output](../agent-structured-output/SKILL.md).
2. Parse exactly the declared syntax. Do not loosen the pattern to "catch more phrasings".
3. On mismatch, reject the read or drop the item. Do not infer a command from the remainder of the sentence.
4. After parsing, the engine still checks permissions, balance, place, and game rules.

## Regex at generation differs from regex at reading

Willard and Louf, llama.cpp GBNF, JSON Schema strict use regex/grammar to **force tokens at generation** according to a fixed pattern. That is the job of [agent-structured-output](../agent-structured-output/SKILL.md). It does not justify regex over already-generated prose.

## Detecting misuse

Adding `(đi|tới|ghé)`, a dish list, `quán` ≥ N words, or a question-mark heuristic over player text: that is not a fixed pattern. Stop.
