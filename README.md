# GestaTome — play the world, keep the book

**Where deeds become a tome.**

GestaTome is an open-source **simulation game**: you and an LLM explore a
living world together, act in it freely, and write a story that is
unmistakably yours. The world pushes back with consequences that *actually
happened* — and when the session ends, it is bound into a book you can
hand to anyone: *this is what I did.*

- **Gesta** — Latin for "deeds done" (*Gesta Romanorum*, the medieval
  collection of deed-stories).
- **Tome** — the book those deeds become.

## Why this is different

What you download and play is a **game with a living simulation** — the
LLM is your co-player and narrator, not the game itself. Most AI roleplay
tools get this backwards: the model invents the world, fudges the numbers,
and tells you things that never happened in it. GestaTome separates the
two jobs cleanly:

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

## Product vision

AI roleplay today has a trust problem: the narrator can invent, forget,
and quietly rewrite what happened — and there is no way to check. The
numbers drift, the inventory disagrees with the story, and a finished
session cannot be handed to anyone as a faithful record.

GestaTome's vision is a **simulation game you co-play with an LLM and
keep as a book**: a world simulated by deterministic code, explored
freely by you and the narrator together, where every deed is recorded
and the finished session is bound into a tome assembled from receipts.
Play is ephemeral by nature; the tome is not. A session you played last
year should still read correctly today, and anyone holding the book
should be able to trust that what it says is what happened — because
the game, not the storyteller, decided what happened.

Three commitments follow from that vision, and they are not negotiable
(aspirations may change; these do not):

- **Truth before theatre.** State is computed by the engine or it did
  not happen. Narration that outruns the receipt is a bug, not flavor.
- **Open and portable.** AGPL-3.0 components you can clone, run, and
  modify piece by piece — no account, no hosted lock-in, no data held
  hostage. Your saves and your books are yours.
- **Clean by construction.** No bundled explicit content in any shipped
  default, fixture, or example. Extensibility is generic and external
  (user-installed mods through declared contract seams), so the public
  tree stays publishable by design rather than by censorship after the
  fact.

## Roadmap

Delivery is by complete player loops (vertical slices), each proven on
the default path with a real model run before the next slice opens —
never by layer, never by fixture alone. Current state: **scaffold
complete** (repositories, public forks, and workspace governance are in
place); the slices below are the work ahead.

1. **The seam** — one turn end to end: intent → structured proposal →
   engine receipt → narration that matches it; a second turn reads the
   first receipt. Proves the engine/LLM boundary actually holds.
2. **A playable session** — create, play several turns, close, reopen:
   identical state and story, no duplicated receipts, no double charges.
3. **Read surfaces from receipts** — tome, HUD, and journal as
   independent packages rendering only engine projections.
4. **The bound book** — finish a session and export a coherent tome a
   reader who never played can follow start to finish, refusals and
   gaps included.
5. **World bridge (optional per title)** — a world-map action outside
   the chat writes back through a receipt and shows up in the next
   narration and HUD turn.
6. **Generic modding seams** — designed only after a playable session
   works end to end: new verbs, entities, and rules as external
   packages behind the same contract.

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
