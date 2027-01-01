# GestaTome — play the world, keep the book

**Where deeds become a tome.**

GestaTome is an open-source **simulation game** you play with an AI
storyteller: explore a living world, act freely, and tell a story that
is unmistakably yours. The world answers with consequences that *actually
happened* — and when the session ends, it is bound into a book you can
hand to anyone: *this is what I did.*

- **Gesta** — Latin for "deeds done" (*Gesta Romanorum*, the medieval
  collection of deed-stories).
- **Tome** — the book those deeds become.

## What you actually do

1. **Create your character and step into the world** — a persistent
   simulation with places, people, items, prices, and time that keep
   moving whether you watch them or not.
2. **Play turn by turn.** Travel, fight, trade, ask, persuade. The
   storyteller reads the world as it is, proposes what happens next,
   and the engine decides what *really* happens — accepting it or
   refusing it with a reason you can see.
3. **Watch it stick.** HP, money, inventory, location, reputation: if
   it changed in the story, it changed in the world. Close the game,
   come back tomorrow — the same world is waiting.
4. **Finish the session, keep the book.** Your deeds are bound into a
   tome assembled from the engine's own records — a coherent book
   someone who never played can read start to finish.

## Why this is different

What you download and play is a **game with a living simulation** — the
LLM is your co-player and narrator, not the game itself. Most AI
roleplay tools get this backwards: the model invents the world, fudges
the numbers, and tells you things that never happened in it. GestaTome
separates the two jobs:

- **A deterministic engine holds the truth.** Location, time,
  inventory, prices, health, money — computed and stored by code,
  never invented by the model. Every turn it validates what you asked
  for, writes the new state (or refuses, with a reason), and issues a
  **receipt**.
- **The LLM only proposes and narrates.** It reads the current state,
  proposes a structured action, then tells the story of what the engine
  *actually did*, per receipt. It never does arithmetic and never
  manages the world state machine on its own.
- **The book is assembled from receipts.** Because every turn leaves an
  immutable record, the story you read back always matches the state
  that really happened — refusals included, told as refusals.

The result: a game you can trust, and a narrator that can be lyrical
without lying.

## Three pillars

### A world that remembers

The simulation is real code, not vibes: turn-based party combat, world
simulation, economy, progression, achievements, dungeons, expeditions,
and trade are computed by the engine (`gk-core`). Save your session,
close it, reopen it next week — same world, same story, no duplicated
receipts and no double charges. What the engine refused, the story
cannot pretend happened.

### Play with a storyteller

Your narrator is a full roleplay frontend, not a chat box: persistent
characters and personas, an AI agent system, generated scene imagery,
lorebooks, and a game shell that keeps the conversation, the state,
and the HUD in one place (`marinara-engine`, deeply modified from
upstream Marinara). Talk out of character to plan, ask the narrator to
stage a scene, or just play — everything is connected.

### Your session becomes a book

Most sessions evaporate when you close the tab. Here, every turn lands
in an immutable receipt ledger, and the finished session is bound from
those receipts into a readable tome — exportable, shareable, and
faithful. Refusals appear as refusals; gaps stay visible instead of
being narrated over. Play is ephemeral by nature; the tome is not.

## This game is for you if…

- you love Heroes III and want to replay familiar maps in a world that
  remembers what you did between battles;
- you enjoy roleplay with an AI narrator but are tired of invented
  inventories, drifting clocks, and stories that contradict themselves;
- you want your playthrough to end as something you can keep — a book
  of your deeds, not a scrollback you will never reread.

## Game features

What you can actually do in the game, system by system. Items marked
**[roadmap]** are the slices still being built (see Roadmap below);
everything else is implemented in the repositories linked here.

**World & simulation**
- A persistent simulated world that remembers: location, time, weather,
  map state, and events survive save/close/reopen (`gk-core` World,
  WorldSim, Time, Saves, Checkpoint). **[roadmap]** the full
  close-and-reopen loop is Slice 2.
- Deterministic receipts: every accepted or refused action is recorded
  by the engine; refused actions change nothing and are narrated as
  refusals. **[roadmap]** proven end to end in Slice 1.
- World maps and sectors you move through turn by turn, with a bridge
  to natives maps (VCMI fork) speaking the same receipt language.
  **[roadmap]** Slice 5.

**Characters & progression**
- Character sheets with 12 absolute attributes, derived stats, status
  effects, auras, and traits — visible in the browser HUD and actor
  sheet (`gk-web` lawn view, actor/aptitude sheets, live HUD).
- Experience, levels, achievements, build presets, and a passive-tree
  progression system (`gk-core` Progression, Achievements, PassiveTree).
- Cultivation as the first growth track on the Keepverse profile.

**Combat & encounters**
- Turn-based party combat on a grid (`gk-core` Battle/Combat, 140+
  domain files): targeting, damage resolution, status effects,
  reactions, and loot — all computed by the engine, narrated after the
  fact.
- Commanders and parties: recruit companions, assign roles, and watch
  them act by the same rules as you.
- Dungeons, expeditions, and seeded encounters (Delve, Dungeon,
  Expeditions) with loot/trade economies attached.

**Items, trade & economy**
- Deep item system: affixes, rarities, uniques, gems, containers,
  crafting-adjacent hooks, and a shop/trade economy with prices the
  engine computes — never the narrator (`gk-core` Items, Trade).
- Companion inventory (bag) and trade surfaces in the browser client.

**Storytelling layer**
- A full roleplay frontend (`marinara-engine`): persistent characters
  and personas, lorebooks, an AI agent system, scene imagery, prompt
  engineering, and exportable session data.
- Narration bound to receipts: the story you read is assembled from
  what the engine did, turn by turn. **[roadmap]** the exported bound
  book is Slice 4.

**Multiple worlds, one core**
- Heroes III profile via the VCMI fork: native adventure-map and
  legion battles streamed into the same receipt language.
- PvZ Fusion profile via the Fusion bridge — available as a bridge
  profile; details in its repository.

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

1. **The seam** — your first turn that the narrator cannot fake:
   intent → structured proposal → engine receipt → narration that
   matches it; the next turn reads the first receipt.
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

GestaTome is in active development and the player loop is being built
slice by slice (see Roadmap). The fastest way to follow along:

- **Browse the code** — start at [gestatome](https://github.com/keepverse/gestatome),
  then clone the pieces you want from the table above.
- **Clone the full workspace** — [Developer setup](docs/setup.md) has the
  exact commands and the branch to work on in every repository.
- **Follow progress** — watch the repositories and read the slice-by-slice
  roadmap above; each slice lands only when proven with a real run.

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
