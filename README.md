# GestaTome Workspace

Outer coordinator for a nested multi-repository workspace. This repository
holds only coordination documentation; every sibling below is an independent
Git repository ignored here.

The layout mirrors the real Keepverse tree: `gk-workflow` is itself a
workspace coordinator, so the nine `gk-*` repositories live **inside**
`gk-workflow/`, not beside it. The directory is named after the repository
itself (not `keepverse/`) so a plain `git clone` lands in the right place
with no rename step.

## Layout

```text
gestatome-workspace/            (this coordinator repo)
  gestatome/                    keepverse/gestatome — public product layer
  gk-workflow/                  keepverse/gk-workflow — Keepverse coordinator
    gk-core/                    keepverse/gk-core — deterministic engine
    gk-web/                     keepverse/gk-web — browser client
    gk-forge/                   keepverse/gk-forge — generators and seedsmith
    gk-fusion/                  keepverse/gk-fusion — optional bridge
    gk-data/                    keepverse/gk-data — private content pack
    gk-content/                 keepverse/gk-content — private content
    gk-assets/                  keepverse/gk-assets — art pipeline
    gk-tests/                   keepverse/gk-tests — cross-repo suites
    gk-vcmi/                    keepverse/gk-vcmi — Keepverse VCMI bridge
  marinara-engine/              keepverse/marinara-engine — clean LLM fork (public once the cleared tree is published)
  vcmi/                         keepverse/vcmi — optional world bridge, public fork (branch story-teller-direct-load)
```

Keepverse is the whole nested set under `gk-workflow/`. `gk-core` is only the
engine repository inside it and must never stand in for all of Keepverse.

## Setup

Clone this coordinator first, then the top-level siblings beside it, then
the Keepverse repositories **inside** `gk-workflow/`:

```powershell
git clone https://github.com/keepverse/gestatome-workspace.git gestatome-workspace
cd gestatome-workspace
git clone https://github.com/keepverse/gestatome.git gestatome
git clone https://github.com/keepverse/gk-workflow.git gk-workflow
git clone https://github.com/keepverse/gk-core.git gk-workflow/gk-core
git clone https://github.com/keepverse/gk-web.git gk-workflow/gk-web
git clone https://github.com/keepverse/gk-forge.git gk-workflow/gk-forge
git clone https://github.com/keepverse/gk-fusion.git gk-workflow/gk-fusion
git clone https://github.com/keepverse/gk-data.git gk-workflow/gk-data
git clone https://github.com/keepverse/gk-content.git gk-workflow/gk-content
git clone https://github.com/keepverse/gk-assets.git gk-workflow/gk-assets
git clone https://github.com/keepverse/gk-tests.git gk-workflow/gk-tests
git clone https://github.com/keepverse/gk-vcmi.git gk-workflow/gk-vcmi
git clone https://github.com/keepverse/marinara-engine.git marinara-engine
git clone -b story-teller-direct-load https://github.com/keepverse/vcmi.git vcmi
```

Private siblings (`gk-data`, `gk-content`) require the credentials normally
used for those repositories and fail by name without them.
`marinara-engine` is currently private only until its cleared, NSFW-free
fork tree is published; it is intended to be public. There is no
workspace-wide pin manifest and no coordinator bootstrap script: each
sibling owns its history, CI, and releases.

See `AGENTS.md` for the operating rules.
