# Workspace setup — clone correctly, work on the right branch

Operational standard for the GestaTome nested multi-repository workspace.
Architecture rationale lives in the product repo's ADR-0005; this page is
the how-to. If this page and a sibling's own `AGENTS.md`/README disagree,
the sibling's own guide wins for that sibling.

## The shape (non-negotiable)

```text
gestatome-workspace/                 coordinator repo (docs only, no code)
  gestatome/                       product layer — you edit here most days
  gk-workflow/                     Keepverse coordinator (its own repo)
    gk-core/                       deterministic engine
    gk-web/                        browser client
    gk-forge/                      generators / seedsmith
    gk-fusion/                     optional bridge (PvZ Fusion profile)
    gk-data/                       content packs (project-generated corpus)
    gk-content/                    original authored content
    gk-assets/                     art pipeline
    gk-tests/                      cross-repo suites
    gk-vcmi/                       Keepverse VCMI bridge
  marinara-engine/                 clean LLM frontend fork
  vcmi/                            VCMI fork (optional world bridge)
```

Rules that follow from the shape:

- Keepverse is **nested**: its nine `gk-*` repos live inside
  `gk-workflow/`, never flattened to the workspace root. `gk-core` alone
  is never shorthand for Keepverse.
- None of our repositories uses submodules. The one exception is inherited:
  upstream VCMI has four, and the `vcmi` fork keeps them. No coordinator pin manifest, no bootstrap
  framework. Each repo resolves, builds, tests, and releases itself.
- The coordinator root tracks only docs and the GitHub issue and pull
  request templates. Sibling source is never committed into it.

## Before you start

Install what the parts you work on need. Git alone is enough to clone.

| Tool | Needed for |
|---|---|
| Git, about 2 GB of free disk | Every clone; installed dependencies and builds need several GB more |
| Node.js 24 | `marinara-engine` (requires `>=24 <27`), `gk-web`, the `gestatome` checks. `gk-web` CI uses Node 22; 24 works too |
| pnpm | `marinara-engine`. The exact version is in its `package.json` (`packageManager`) |
| .NET 8 SDK | `gk-core`, `gk-forge`, `gk-vcmi`, `gk-fusion`. A newer SDK also works when the .NET 8 runtime is installed beside it |
| Python 3.11+, callable as `python` | `gk-core` and `gk-forge` scripts, and the guard tests that start them. Where only `python3` exists, add a `python` alias on `PATH`, or those tests fail |
| Windows and a PvZ Fusion install | Only the `gk-fusion` injector and launcher |
| CMake, a C++ toolchain, Qt, Conan | Only `vcmi`; follow its own `docs/developers/Building_*.md` |

If `dotnet` is installed under your home folder and not found, add that
folder to `PATH` and set `DOTNET_ROOT` to it.

## Clone it (fresh machine)

The commands work in PowerShell, bash and zsh. Keep the order:
`gk-workflow` must exist before the nine repositories inside it, because
Git refuses to clone into a folder that is not empty.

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
git clone -b keepverse/dev --recurse-submodules https://github.com/keepverse/vcmi.git vcmi
git -C marinara-engine remote add upstream https://github.com/Pasta-Devs/Marinara-Engine.git
git -C vcmi remote add upstream https://github.com/vcmi/vcmi.git
```

Every clone above targets **our fork** under `keepverse/` — never the
upstream originals. A plain clone lands on each fork's default branch
(`main` for Marinara, `develop` for VCMI) — the `-b keepverse/dev` flags
are what put you on the work branches the table below mandates. The
`upstream` remotes added afterwards point at the original projects and
exist only as fetch sources for absorbing upstream changes into
`keepverse/dev`; you never clone from them and never push to them.

If `vcmi` was cloned without `--recurse-submodules`, its build fails on
missing folders. Fix it in place with
`git -C vcmi submodule update --init --recursive`.

Working in a Git worktree of this coordinator? Siblings are ignored files,
so a new worktree starts without them and removing the worktree deletes
them. Clone them again there, and push sibling work before removing it.

Reading every repository needs no credentials; pushing does. There is no
workspace-wide pin manifest and no coordinator bootstrap script: each
sibling owns its history, CI, and releases.

## Which branch you work on (read before editing anything)

| Repository | Work on | Never commit directly to | Notes |
|---|---|---|---|
| `gestatome` | `main` | — | Product layer. Small, docs-first repo; its CI guards run there. |
| `gk-workflow` | `main` | — | Keepverse coordinator root (docs/tooling only). |
| `gk-core` | `main` | — | Engine. Its own `AGENTS.md` is binding. There is no separate dev branch; do not invent one. |
| `gk-web`, `gk-forge`, `gk-fusion`, `gk-assets`, `gk-tests`, `gk-vcmi` | their `main` | — | Each owns its CI and releases. |
| `gk-data`, `gk-content` | their `main` | — | Content. Rules live in those repos. |
| `marinara-engine` | **`keepverse/dev`** | `main` | `main` = clean upstream v2.5.4 release line. Promote `keepverse/dev` → `main` deliberately; absorb upstream into `keepverse/dev` via the `upstream` remote. |
| `vcmi` | **`keepverse/dev`** | upstream branches | Full upstream fork (default `develop`). StoryTeller layer lives on `keepverse/dev`. |

If you are unsure which branch a repo wants, stop and check that repo's own
`AGENTS.md`/README before editing. Fork rule: code in fork-owned files,
thin marked hooks in upstream files, merge upstream early while deltas
are small.

## Verify your setup

There is no coordinator bootstrap or check script by design. Setup is
done when every sibling is on its work branch and level with its own
`origin` (never compare with another local checkout on this machine).

bash / zsh:

```bash
for d in gestatome marinara-engine vcmi gk-workflow gk-workflow/gk-*; do
  git -C "$d" fetch -q origin
  echo "$d: $(git -C "$d" status -sb | head -1)"
done
git -C vcmi submodule status   # four lines, none starting with "-"
git ls-files                   # only the coordinator docs
```

PowerShell:

```powershell
$repos = @('gestatome','marinara-engine','vcmi','gk-workflow') + (Get-ChildItem gk-workflow -Directory -Filter 'gk-*' | ForEach-Object { "gk-workflow/$($_.Name)" })
foreach ($d in $repos) { git -C $d fetch -q origin; "${d}: $(git -C $d status -sb | Select-Object -First 1)" }
git -C vcmi submodule status
git ls-files
```

Expect 13 lines: `## keepverse/dev...origin/keepverse/dev` for the two
forks, `## main...origin/main` for the rest, none ending in `[behind N]`.

If a sibling is behind its `origin`, fast-forward it in that sibling
(`git -C <sibling> pull --ff-only`) or resolve the conflict there — the
workspace never pins a second answer.

## Build and run

Each sibling's own guide has the details. These are the shortest commands
that prove a fresh clone works; run each block from the workspace root.

**The game** — build the client first, then the server that carries it.
Play on `http://127.0.0.1:5090`:

```powershell
cd gk-workflow/gk-web/web/keepverse-game
npm ci
npm run build
cd ../../../gk-core
dotnet run --project src/Keepverse.Server
```

**Older engine server** — the larger RPG systems; answers on
`http://127.0.0.1:5088/health`:

```powershell
cd gk-workflow/gk-core
dotnet build FusionRpg.slnx
dotnet run --project src/FusionRpg.Server
```

**Older browser client** — the npm package is two folders down. The build is
written into the server's `wwwroot`, so build it, then open the server's
address:

```powershell
cd gk-workflow/gk-web/web/fusion-rpg-web
npm ci
npm run build
```

**LLM frontend** — answers on `http://127.0.0.1:7860`:

```powershell
cd marinara-engine
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

**Product layer** — nothing to install; see "Verify the product repo" below.

### Choosing content packs

The game plays the `fantasy` pack. The older server and its client read a
list of content packs from `gk-data/packs`. The default list is `fantasy` alone. Set
`KEEPVERSE_PACKS` to load others, in order, for both the client build and
the server:

```powershell
$env:KEEPVERSE_PACKS = "fantasy,sunpetal"     # bash: export KEEPVERSE_PACKS=fantasy,sunpetal
```

`fantasy` holds the new game's content only, so the older server's log lists
its features as `OFF`. That is expected. The rules for combining packs live in
`gk-workflow/gk-data/README.md`.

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
