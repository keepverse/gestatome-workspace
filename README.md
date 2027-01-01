# GestaTome — play a story, keep the book

**Where deeds become a tome.**

GestaTome is an open-source system for playing a story inside a simulated
world — and keeping it. You act in the world, the world answers with
consequences that *actually happened*, and your whole session is bound
into a book you can hand to anyone: *this is what I did.*

- **Gesta** — Latin for "deeds done" (*Gesta Romanorum*, the medieval
  collection of deed-stories).
- **Tome** — the book those deeds become.

## Why this is different

Most AI roleplay forgets, fudges numbers, and tells you things that never
happened in its own world. GestaTome separates the two jobs cleanly:

- **A deterministic engine holds the truth.** Location, time, inventory,
  prices, health, money — computed and stored by code, never invented by
  the model. Every turn it validates what you asked for, writes the new
  state (or refuses, with a reason), and issues a **receipt**.
- **The LLM only proposes and narrates.** It reads the current state,
  proposes a structured action, then tells the story of what the engine
  *actually did*, per receipt. It never does arithmetic and never manages
  the world state machine on its own.
- **The book is assembled from receipts.** Because every turn leaves an
  immutable record, the story you read back always matches the state that
  really happened — refusals included, told as refusals.

The result: a play session you can finish, export, and share as a book;
machines you can trust; and a narrator that can be lyrical without lying.

## What's inside

GestaTome is a workspace of independent repositories. Each owns its piece;

| Part | Repository | What it does |
|---|---|---|
| Product layer | [gestatome](https://github.com/keepverse/gestatome) | Session flow, LLM interaction, narration assembly, HUD/journal surfaces |
| LLM frontend | [marinara-engine](https://github.com/keepverse/marinara-engine) | Deeply modified Marinara fork — chat, roleplay, agents, and Game Mode shell rebuilt around the Keepverse engine contract |
| Deterministic engine | [gk-core](https://github.com/keepverse/gk-core) | Contracts, RPG core, data layer, server, and balance numbers |
| Browser client | [gk-web](https://github.com/keepverse/gk-web) | Lawn view, character/item sheets, live HUD |
| Content generation | [gk-forge](https://github.com/keepverse/gk-forge) | Generators and seedsmith; every shipped corpus is produced here |
| Fusion bridge | [gk-fusion](https://github.com/keepverse/gk-fusion) | PvZ Fusion profile: injector, loader hosts, launcher |
| VCMI bridge | [gk-vcmi](https://github.com/keepverse/gk-vcmi) · [vcmi](https://github.com/keepverse/vcmi) | Heroes III engine fork with a live StoryTeller layer for streamed art and input |
| Game data | [gk-data](https://github.com/keepverse/gk-data) · [gk-content](https://github.com/keepverse/gk-content) | Project-generated corpus and authored content under the project's own contracts |
| Art pipeline | [gk-assets](https://github.com/keepverse/gk-assets) | Blender-authored assets and VFX tooling |
| Workspace root | [gk-workflow](https://github.com/keepverse/gk-workflow) | Keepverse shared docs and tooling |

**Highlights**

- **Playable worlds, real consequences.** Turn-based party combat, world
  simulation, economy, and progression are computed by the engine; your
  choices persist and can be re-read turn by turn.
- **Two worlds, one bridge.** Heroes III (VCMI fork) and PvZ Fusion
  profiles plug into the same deterministic core through thin bridges —
  the map you fight on stays native, the story state stays honest.
- **Modding by design.** Content (verbs, entities, rules, text) extends
  through declared contract seams as external packages — data packs by
  default, code mods by explicit opt-in. No bundled explicit content,
  ever, in any shipped default.
- **Open and portable.** AGPL-3.0 throughout (each component keeps its
  own upstream license where it builds on one). Clone any piece on its
  own; compose the workspace when you want the whole system.

## Get started

New here? Start with the product layer, then clone what you need:

1. [gestatome](https://github.com/keepverse/gestatome) — what the system
   is, how a session works, and current status.
2. [Developer setup](docs/setup.md) — clone the full workspace, pick the
   right branch in every repository, and verify your setup.
3. [Contributing & rules](docs/) — architecture decisions, working rules,
   and lessons learned the expensive way.

## Documentation

- [Setup & branch guide](docs/setup.md) — the operational standard.
- [Architecture decisions](https://github.com/keepverse/gestatome/tree/main/docs/adr)
  — why the engine/LLM boundary is drawn where it is.
- [Working rules](AGENTS.md) — how contributors and agents work here.

## License

Each repository carries its own license (see its `LICENSE`); this
coordinator is AGPL-3.0-only. Third-party components keep their original
licenses and are recorded in their owning repository.
