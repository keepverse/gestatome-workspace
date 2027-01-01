# Research sources · LLM, context, eval

Read when cross-checking the skill against external material. Read date: 26-12-2026.

## Project owner's rules

- For this kind of edit and test, force the agent to run the LLM; otherwise the edit is meaningless.
- To test whether this architecture works, apply AI-engineering verification like prompt engineering.
- Context engineering.
- etc. — update the skill set to guide agents on how LLMs and state machines work together.
- It is fixing bugs but never running an LLM test — how can it verify prompt and context are correct?

## Prompt and context

| Source | Usable conclusion |
|---|---|
| [Anthropic, Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) | Context engineering is the next step after prompt engineering. Context is every token at sampling time: system, tools, history, external data. Optimize for a small, high-signal token set. Context rot: longer means worse recall. Prompt at moderate height: no hard if-else, no overly vague guidance. |
| [Anthropic, Writing effective tools for AI agents](https://www.anthropic.com/research/writing-tools-for-agents) | A tool is a contract between deterministic machine and non-deterministic agent. Parameter names must be clear. Tool bloat makes the model choose wrong. |
| [Claude Cookbook, context engineering](https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools) | Old tool results can be cut from context when the data is re-fetchable. Keep what is still needed for the next turn. |

## LLM eval

| Source | Usable conclusion |
|---|---|
| [Anthropic, Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) | Eval: give input, grade output. Transcript is words/tools; outcome is final state. Since the agent changes state, grade both. Capability evals climb; regression evals near 100%. When the model changes between runs, need many trials to conclude probability. |
| [Jaypore Labs, mock LLM vs real call](https://jayporelabs.com/blog/mock-llms-in-tests) | Mock for parser, retry, error shape. Call for real for behavior, drift, before accepting prompt changes. Green mock does not prove the model. |
| [Production Agent Engineering, eval harness](https://fahimfaisal.info/learn-production-agent/05_quality_and_observability/03-build-an-eval-harness.html) | Scripted mock checks the harness. Live run checks the agent. One live run is one sample. |

## Already in Studio

- 00 §2: LLM proposes, engine writes.
- [When changing an LLM call path](../../../../AGENTS.md): compare the actual prompt sent.
- Strata default `127.0.0.1:18090`; do not use port 1234.
- Case 26-12-2026: structured seam fixture 6/6; only after the Lead called real Strata did the walking line mismatch the HUD, and after `d90364c76d0` the walking line matched night but the question turn still leaked the prompt. Without calling the LLM, those two places would not show.