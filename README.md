# GestaTome — play the world, keep the book

**An open-source fantasy RPG where an AI tells the story, and a real game engine decides what happened.**

<!-- Banner and gameplay images go here once the interface is settled. -->

Most AI storytellers forget your inventory, invent your victories and lose
track of the time. In GestaTome they cannot. Every move you make goes
through a deterministic game engine. The engine decides, writes a receipt,
and only then does the narrator speak. When your session ends, those
receipts become a book of what you really did.

*Gesta* is Latin for "deeds done". A *tome* is where they end up.

> **Early development.** You can play the first game loop today. The
> storyteller and the engine both run, and connecting them is the work
> in progress. There is no packaged release yet.

## What makes it different

- **A world that cannot be talked into things.** Health, gold, items,
  place and time are computed by code. If the engine refuses your move,
  the story says so.
- **A storyteller free to be dramatic.** The AI never does the arithmetic,
  so it can spend its words on the scene.
- **A book at the end.** Your playthrough becomes something you can hand
  to a friend who never played.
- **Yours to run and change.** It runs on your machine with no account.
  Worlds are content packs, and you can load several together.

## What you can play today

| | State |
|---|---|
| **The next contract** — invent a hero with no class, take a contract, fight on a small hex field that burns, freezes and breaks, pick your loot, grow your tree, and go back to a harder fight | Playable in the browser |
| **Creatures, items, passive trees, world map** — the larger RPG systems | Working in the engine with the `sunpetal` pack; screens are still changing |
| **AI storyteller** — characters, lorebooks, agents and scenes | Runs on its own; bring your own model |
| **The storyteller playing by the engine's rules** | Next milestone |
| **Save, reopen and continue the same story** | Planned |
| **Your session as a finished book** | Planned |
| **Heroes III maps as worlds**, using your own copy of the game | Planned; the bridge exists |

The milestones, each with its own test for "done", are in
[vertical slices](https://github.com/keepverse/gestatome/blob/main/docs/vertical-slices.md).

## Play it now

You need Git, Node.js 22 or newer and the .NET 8 SDK. In bash or zsh:

```bash
git clone https://github.com/keepverse/gk-workflow.git && cd gk-workflow
for r in core web data; do git clone https://github.com/keepverse/gk-$r.git; done
(cd gk-web/web/keepverse-game && npm ci && npm run build)
cd gk-core && dotnet run --project src/Keepverse.Server
```

Open <http://127.0.0.1:5090>. Your hero is saved after every move, so you
can close the page whenever you like. For the storyteller and the whole workspace, follow the
[setup guide](docs/setup.md).

## Help build it

The project is young, so a small contribution shows. You do not need to
know the whole codebase:

- **Artists:** every figure is a paper cut-out drawn in code. New ones are welcome.
- **Writers and designers:** a content pack is JSON with a manifest. You
  can add a world without writing engine code.
- **Developers:** C# for the engine, TypeScript for the clients.
- **Players:** win three contracts and tell us what was confusing.

Start with the [contributing guide](CONTRIBUTING.md), or
[open an issue](https://github.com/keepverse/gestatome-workspace/issues/new/choose)
with a question or an idea.

## How the project is laid out

| Repository | What it is | License |
|---|---|---|
| [gestatome](https://github.com/keepverse/gestatome) | The product: sessions, narration and the book | AGPL-3.0 |
| [gk-core](https://github.com/keepverse/gk-core) | The deterministic engine and server | AGPL-3.0 |
| [gk-web](https://github.com/keepverse/gk-web) | The browser game client | AGPL-3.0 |
| [gk-data](https://github.com/keepverse/gk-data) | Content packs | MIT |
| [gk-content](https://github.com/keepverse/gk-content) | Original names and text | AGPL-3.0 |
| [gk-assets](https://github.com/keepverse/gk-assets) | Art and effects sources | CC BY 4.0, code MIT |
| [gk-forge](https://github.com/keepverse/gk-forge) | Content generators and validators | AGPL-3.0 |
| [gk-tests](https://github.com/keepverse/gk-tests) | Tests that span repositories | AGPL-3.0 |
| [marinara-engine](https://github.com/keepverse/marinara-engine) | The AI storyteller, a fork of [Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine) | AGPL-3.0 |
| [vcmi](https://github.com/keepverse/vcmi) · [gk-vcmi](https://github.com/keepverse/gk-vcmi) | Optional Heroes III bridge, with a fork of [VCMI](https://github.com/vcmi/vcmi) | GPL-2.0 · AGPL-3.0 |
| [gk-fusion](https://github.com/keepverse/gk-fusion) | Optional PvZ Fusion bridge | AGPL-3.0 |
| [gk-workflow](https://github.com/keepverse/gk-workflow) | Shared documentation and tools for the `gk-*` repositories | AGPL-3.0 |

Why the line between engine and AI is drawn where it is:
[architecture decisions](https://github.com/keepverse/gestatome/tree/main/docs/adr).

## What we promise

- **Truth before theatre.** A story that says more than the engine did is
  a bug.
- **No lock-in.** No account and no hosted service. Your saves and books
  stay on your machine.
- **Clean by default.** We ship no explicit content.

## License and trademarks

Each repository carries its own `LICENSE`, and this one is AGPL-3.0-only.

GestaTome is a fan-made project. It is not affiliated with or endorsed by
Ubisoft, Electronic Arts, PopCap, the VCMI team or the Marinara Engine
team. *Heroes of Might and Magic* and *Plants vs. Zombies* are trademarks
of their owners. We ship no files from those games: the optional bridges
need your own legal copy.
