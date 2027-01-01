# Research sources · natural language and structured data

Read when comparing skill rules against external material. Read date: 26-12-2026.

## Project owner's rules

- Using regex on natural language is only valid for fixed patterns.
- LLM-generated text cannot be parsed with regex.
- Sim engine input must be produced and forced into structure by the agent (data driven).

## Regex over LLM prose

| Source | Usable conclusion |
|---|---|
| [Density Labs, Parsing model output with a regex](https://densitylabs.io/blog/parsing-model-output-with-regex/) | Model output is not a stable format. Regex is written for how the model wrote during development. Matching for a long time does not prove correctness. On drift it silently returns empty. Way out: receive the answer in a declared field and validate schema. |
| [Nadeem Yousaf, 19 bugs, one root cause](https://nadeemyousaf.dev/notes/regex-post-processing-is-compounding-debt/) | About 40 regex post-processing rules over model text. Each new word adds a pattern. Switch to JSON with keys: the model classifies at generation, the machine validates schema. |
| [arXiv 2605.07293, Parsing-Induced Suppression](https://arxiv.org/abs/2605.07293) | Same model output. Strict regex parser: 0% threat accuracy. Relaxed parser: 76%. The gap is caused by the reader. |

## Forcing structure at generation

| Source | Usable conclusion |
|---|---|
| [OpenAI Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs) | Strict `json_schema` forces output to the schema. JSON mode only guarantees valid JSON. The application still handles refusal, truncation, and business rules the schema cannot express. |
| [OpenAI Function calling](https://developers.openai.com/api/docs/guides/function-calling) | Tools carry a JSON Schema. `strict: true` forces arguments to the schema. `additionalProperties: false`; every property goes into `required`. |
| [Anthropic Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) | JSON outputs under schema. Use when code will parse the answer. |
| [Anthropic Strict tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use) | `strict: true` forces tool input to the schema. Without strict, types and required fields may drift. |
| [llama.cpp GBNF](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md) | Grammar or JSON Schema forces tokens at generation. Schema does not enter the prompt except via the tool path. The prompt must still describe the fields. Unsupported schema features are silently dropped; the client must still validate. |
| [Willard & Louf, arXiv 2307.09702](https://arxiv.org/abs/2307.09702) | Regex/CFG used to mask tokens at generation. That is forcing output to a fixed pattern, not reading already-generated prose. |
| [Tam et al., Let Me Speak Freely?, arXiv 2408.02442](https://arxiv.org/abs/2408.02442) | Forcing the whole answer into JSON/XML reduces reasoning. Separating free prose then converting to structured form preserves quality better. For Game Mode: narration keeps its prose; the ledger channel is forced under schema. |

Shape correct is not truth. Schema does not replace the checks for wallet, place, permissions, and game rules.

## GM and the simulated world

| Source | Usable conclusion |
|---|---|
| [Orchestrated Reality, arXiv 2606.16014](https://arxiv.org/abs/2606.16014) | State is a JSON tree. The agent proposes a schema-validated delta. Validate schema, permissions, rules. Apply atomically. Prose does not write state on its own. An action is a structured intent type plus parameters. |
| [Labyrinth, arXiv 2409.06949](https://arxiv.org/abs/2409.06949) | GM calls a dice function and a state-edit function. Narration does not replace the ledger. Function calling increases state consistency. |
| [Hidden Door agentic story harness](https://www.hiddendoor.co/blog/agentic-story-harness-narrative-ai-context-model) | DM uses tools: world context, history, scene quality, playbook. The engine holds typed state. |

## Studio design already in place

- 00 §2 four authorities: LLM writes tags; tags pass validation then fold.
- A4: the model picks from a list then writes prose.
- A5: facts without tags are extracted at the scene boundary with one model call, not with regex.
- §9: refuse, record, narrate consistently next turn.
- Strata `tools/strata/engine.py`: rejects native `tools`; accepts `response_format` `json_object` / `json_schema`.

## Checking prompt and context

Fixtures and mocks do not prove the model read the instructions correctly. Call a real LLM. See [llm-state-machine](../../llm-state-machine/SKILL.md) and lesson 022.

## Cases in repo

Worktree architecture `intent-compiler.ts`: regex/keywords over Vietnamese player text, attaching tags to the GM reply. Fifteen rejections. Rejected by the project owner. Not merged to main. Details at evidence stop-regex.
