# GestaTome workspace skill index

Project working-method skills for this workspace, copied from the
Dynamic Story Studio project skills. Read this index before `router`
when the work involves the workspace or its siblings. Project skills
are not replaced by the skill `router` points to.

Copy notes:

- Only the organization / working-method core was copied (the 10 skills
  below). Machine- and host-specific skills from the source workspace
  (Marinara host setup family, Strata/Basalt model operation, ComfyUI
  image generation) were not copied.
- Absolute local paths from the source machine were replaced with
  placeholders such as `<workspace>`, `<release-dir>`, and
  `<playtest-run-dir>`.
- Links to source-workspace `docs/` and `lessions/` were unwrapped to
  plain text; those references are provenance from the source workspace
  and do not exist in this coordinator. Tools referenced inside a skill
  (for example the playtest harness) live in their owning sibling
  repository and were not copied here.
- These skills are workspace coordination docs. Sibling source is never
  committed into this coordinator.

| Skill | When to load | What the skill owns |
|---|---|---|
| [architecture-thinking](architecture-thinking/SKILL.md) | Concluding a cause, auditing architecture, SOLID / "do not rewrite", repeated failures, green stubs while the default path slips, a local rule still holds, blaming GM/LLM | Thinking: architecture is the full user loop completed. [Thinking-error index](architecture-thinking/index.md) |
| [natural-language-processing](natural-language-processing/SKILL.md) | Regex, keywords or heuristics on player text or LLM prose; sim input; the LLM–sim boundary; tags, tools, JSON schema; intent-compilation brief | Regex only for fixed patterns. LLM prose cannot be parsed with regex. Sim input is produced and forced into structure by the agent. [Index](natural-language-processing/index.md) |
| [regex-fixed-patterns](regex-fixed-patterns/SKILL.md) | Reading GM tags, `ENGINE REFUSED`, schema'd JSON, machine logs | Regex only on machine-defined patterns |
| [agent-structured-output](agent-structured-output/SKILL.md) | Forcing an LLM to emit a proposal for the ledger; choosing schema, tool, `json_schema` | Agent produces structured data; machine checks shape then rules |
| [sim-engine-input](sim-engine-input/SKILL.md) | Connecting player intent, GM tags, A5, proposed facts into the sim | Sim only accepts agent-produced, schema-forced objects |
| [llm-state-machine](llm-state-machine/SKILL.md) | Editing GM prompts, context, the LLM–sim boundary, structured intent, narration per receipt; about to take a fixture as proof prompt/context are correct | LLM proposes and narrates; engine holds state. Prompt/context are only correct after a real LLM run |
| [product-delivery-principles](product-delivery-principles/SKILL.md) | Planning, implementing, fixing, integrating, accepting | Result the user receives on the real build |
| [recursive-task-decomposition-goal-preservation](recursive-task-decomposition-goal-preservation/SKILL.md) | Complex, multi-stage, open-ended or long-running work; master plans, multi-repo programs, replanning after evidence | Goal Contract, just-in-time decomposition, dependency-aware waves, task-readiness gate, dynamic work discovery, wave reconciliation, durable state and context recovery, goal-integrity change control, completion protocol |
| [game-delivery-lead](game-delivery-lead/SKILL.md) | Lead for Game Mode, reviewing a worker, independent playtest on an install | Task assignment, session reuse, recut, evidence comparison |
| [game-mode-playtest](game-mode-playtest/SKILL.md) | Independent playtest of Game Mode | Playing with the tool set, reading journal and images |

When the work involves both a conclusion and delivery: load `architecture-thinking` first, then the delivery skill. A skewed conclusion makes the delivery process only faster in the wrong direction.

General game-dev skills (`router` and engine/genre skills) still follow `router` after checking this table.
