# Index of the natural language processing skill

Read [natural-language-processing](SKILL.md) first. The three sub-skills each own one gate.

| Skill | When to load | What the skill owns |
|---|---|---|
| [regex-fixed-patterns](../regex-fixed-patterns/SKILL.md) | Reading tags, machine logs, JSON already under schema, declared grammar | Regex only on fixed patterns |
| [agent-structured-output](../agent-structured-output/SKILL.md) | Forcing an LLM/agent to emit a proposal to record, choosing schema/tool/`json_schema` | Agent produces structured data; machine checks shape then rules |
| [sim-engine-input](../sim-engine-input/SKILL.md) | LLM–sim boundary, player intent, GM tags, A5, proposed facts | Sim input only accepts agent-produced, schema-forced objects |
| [llm-state-machine](../llm-state-machine/SKILL.md) | Prompts, context, checking with a real LLM, narration per receipt | A fixture does not prove prompt/context. Must run the default LLM |

Research source: [references/research.md](references/research.md). Lessons: 021, 020.
