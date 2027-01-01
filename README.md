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
  marinara-engine/              keepverse/marinara-engine — clean LLM fork (public)
  vcmi/                         keepverse/vcmi — optional world bridge, public fork (work branch keepverse/dev)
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
git clone -b keepverse/dev https://github.com/keepverse/marinara-engine.git marinara-engine
git clone -b keepverse/dev https://github.com/keepverse/vcmi.git vcmi
git -C marinara-engine remote add upstream https://github.com/Pasta-Devs/Marinara-Engine.git
git -C vcmi remote add upstream https://github.com/vcmi/vcmi.git
```

Every clone above targets **our fork** under `keepverse/` — never the
upstream originals. A plain clone lands on each fork's default branch
(`main` for Marinara, `develop` for VCMI) — the `-b keepverse/dev` flags
are what put you on the work branches the table below mandates. The
`upstream` remotes added afterwards point at the original projects
(`Pasta-Devs/Marinara-Engine`, `vcmi/vcmi`) and exist only as fetch
sources for absorbing upstream changes into `keepverse/dev`; you never
clone from them and never push to them.

Private siblings (`gk-data`, `gk-content`) require the credentials normally
used for those repositories and fail by name without them. There is no
workspace-wide pin manifest and no coordinator bootstrap script: each
sibling owns its history, CI, and releases.

## Which branch you work on (read before editing anything)

| Repository | Work on | Never commit directly to | Notes |
|---|---|---|---|
| `gestatome` | `main` | — | Product layer. Small, docs-first repo; its CI guards run there. |
| `gk-workflow` | `main` | — | Keepverse coordinator root (docs/tooling only). |
| `gk-core` | `main` | — | Engine. Its own `AGENTS.md` is binding. There is no separate dev branch; do not invent one. |
| `gk-web`, `gk-forge`, `gk-fusion`, `gk-assets`, `gk-tests`, `gk-vcmi` | their `main` | — | Each owns its CI and releases. |
| `gk-data`, `gk-content` | their `main` | — | Private content. Rules live in those repos. |
| `marinara-engine` | **`keepverse/dev`** | `main` | `main` = clean upstream v2.5.4 release line. Promote `keepverse/dev` → `main` deliberately; absorb upstream into `keepverse/dev` via the `upstream` remote. |
| `vcmi` | **`keepverse/dev`** | upstream branches | Full upstream fork (default `develop`). StoryTeller layer lives on `keepverse/dev`; `story-teller-direct-load` is its predecessor tip. |

If you are unsure which branch a repo wants, stop and check that repo's own
`AGENTS.md`/README before editing. Fork rule: code in fork-owned files,
thin marked hooks in upstream files, merge upstream early while deltas
are small.

## Verify your setup

There is no coordinator bootstrap or check script by design. Setup is
done when all of the following hold, checked against each sibling's own
`origin` (never against another local checkout on this machine):

```powershell
git -C gestatome branch --show-current                       # main
git -C marinara-engine branch --show-current                 # keepverse/dev
git -C vcmi branch --show-current                            # keepverse/dev
git -C gk-workflow/gk-core fetch origin; git -C gk-workflow/gk-core rev-parse HEAD origin/main
git ls-files                                                  # only the 4 coordinator docs
```

If a sibling is behind its `origin`, fast-forward it in that sibling
(`git -C <sibling> pull --ff-only`) or resolve the conflict there — the
workspace never pins a second answer.

## Daily operations

- **Status across siblings:** `git -C <sibling> status` per repo you
  touched. Commit in the owning repo first; never stage sibling source
  into a coordinator or parent.
- **Engine contract:** `gk-workflow/gk-core/src/FusionRpg.Contracts` is
  where the deterministic engine's contract lives. Read it before
  designing any surface that calls the engine.
- **Update a sibling:** `git -C <sibling> pull` in that sibling only.
  There is no workspace-wide pin to bump.
- **Absorb upstream (forks):** your working clone always comes from our
  fork (`origin` = `keepverse/...`); correctness is judged against that
  origin, never against another local tree. The `upstream` remote added
  during Setup is fetch-only, for absorbing the original project's
  changes: fetch it (`git -C <fork> fetch upstream`), merge
  `upstream/main` (Marinara) or `upstream/develop` (VCMI) into
  `keepverse/dev`, resolve conflicts only at the hook layer, run that
  repo's build + regression suite, then promote: Marinara
  `keepverse/dev` → `main` by reviewed merge; VCMI work stays on
  `keepverse/dev`.
- **Milestone pinning (Marinara):** when absorbing, record the upstream
  milestone being absorbed (`vX.Y.Z` tag or full SHA) in the absorb
  commit message, and keep `refs/upstream/*` fetched on the fork remote
  as the durable anchor. `main` stays at the last promoted milestone;
  never guess the milestone from prose.
- **Retire predecessor branches (VCMI):** `story-teller-direct-load` is
  the predecessor of `keepverse/dev` (same tip today). Delete it from
  the remote in the same change that next advances `keepverse/dev`, so
  only one work branch remains.
- **Verify the product repo:** `node scripts/check-submodules.mjs`,
  `node scripts/check-locales.mjs`, and `node scripts/check-portability.mjs`
  inside `gestatome/` (all three also run in CI).
- **Before concluding a task:** say what you ran, what you did not run,
  and which siblings you touched. A claim without that line is unfinished.

## What must never happen

- Sibling source appearing in this coordinator's `git ls-files`.
- A `gk-*` folder at this workspace root (they belong in `gk-workflow/`).
- Commits to `marinara-engine/main` or to upstream branches of `vcmi`.
- A second copy of a sibling kept "just in case" — one source per repo,
  inside this workspace, edited there.

See `AGENTS.md` for the operating rules.
