# GestaTome Workspace

Coordinator repository for the GestaTome multi-repository workspace. It
follows the Keepverse root model: this repository holds only coordination
documentation, and every product below is an independent Git repository
ignored here.

## Siblings

| Path | Repository | Role |
|---|---|---|
| `gestatome/` | `keepverse/gestatome` | Public product layer |
| `keepverse/` | `keepverse/gk-workflow` | Keepverse workspace coordinator |
| `gk-core/` | `keepverse/gk-core` | Keepverse deterministic engine |
| `gk-web/` | `keepverse/gk-web` | Keepverse browser client |
| `gk-forge/` | `keepverse/gk-forge` | Keepverse generators and seedsmith |
| `gk-fusion/` | `keepverse/gk-fusion` | Optional Keepverse bridge |
| `gk-data/` | `keepverse/gk-data` | Private Keepverse content pack |
| `gk-content/` | `keepverse/gk-content` | Private Keepverse content |
| `gk-assets/` | `keepverse/gk-assets` | Keepverse art pipeline |
| `gk-tests/` | `keepverse/gk-tests` | Cross-repository Keepverse suites |
| `gk-vcmi/` | `keepverse/gk-vcmi` | Keepverse VCMI bridge |
| `marinara-engine/` | `keepverse/marinara-engine` | Clean LLM frontend fork |
| `vcmi/` | `keepverse/vcmi` | Optional world-map bridge |

Keepverse is the full sibling set above. `gk-core` is only the engine
repository inside it and must never stand in for all of Keepverse.

## Setup

Clone each sibling beside this coordinator, using its own remote and
branch rules:

```powershell
git clone https://github.com/keepverse/gestatome.git gestatome
git clone https://github.com/keepverse/gk-workflow.git keepverse
git clone https://github.com/keepverse/gk-core.git gk-core
git clone https://github.com/keepverse/gk-web.git gk-web
git clone https://github.com/keepverse/gk-forge.git gk-forge
git clone https://github.com/keepverse/gk-fusion.git gk-fusion
git clone https://github.com/keepverse/gk-data.git gk-data
git clone https://github.com/keepverse/gk-content.git gk-content
git clone https://github.com/keepverse/gk-assets.git gk-assets
git clone https://github.com/keepverse/gk-tests.git gk-tests
git clone https://github.com/keepverse/gk-vcmi.git gk-vcmi
git clone https://github.com/keepverse/marinara-engine.git marinara-engine
git clone https://github.com/keepverse/vcmi.git vcmi
```

Private siblings require the credentials normally used for those
repositories. There is no workspace-wide pin manifest and no coordinator
bootstrap script: each sibling owns its history, CI, and releases.

See `AGENTS.md` for the operating rules.
