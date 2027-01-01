# GestaTome Workspace

This repository coordinates the GestaTome multi-repository workspace. It is
not a monorepo and contains no product source code.

Each sibling is an independent Git repository with its own history,
branches, workflows, and releases:

| Path | Repository | Role |
|---|---|---|
| `gestatome/` | `keepverse/gestatome` | Public product layer |
| `keepverse/` | `keepverse/gk-workflow` | Keepverse workspace coordinator |
| `gk-core/` | `keepverse/gk-core` | Deterministic engine |
| `gk-web/` | `keepverse/gk-web` | Keepverse browser client |
| `gk-forge/` | `keepverse/gk-forge` | Keepverse content generators and seedsmith |
| `gk-fusion/` | `keepverse/gk-fusion` | Optional Keepverse bridge |
| `gk-data/` | `keepverse/gk-data` | Private Keepverse content pack |
| `gk-content/` | `keepverse/gk-content` | Private Keepverse content |
| `gk-assets/` | `keepverse/gk-assets` | Keepverse art pipeline |
| `gk-tests/` | `keepverse/gk-tests` | Cross-repository Keepverse suites |
| `gk-vcmi/` | `keepverse/gk-vcmi` | Keepverse VCMI bridge |
| `marinara-engine/` | `keepverse/marinara-engine` | Clean LLM frontend fork |
| `vcmi/` | `keepverse/vcmi` | Optional world-map bridge |

Keepverse is the full sibling set above. `gk-core` is only the deterministic
engine repository inside that workspace; it must never be used as shorthand
for all of Keepverse.

`workspace.yaml` is the reproducible manifest. It records every sibling's
remote, relative path, role, and exact commit. The sibling directories are
ignored by this coordinator repository.

## Bootstrap

Materialize the workspace at the recorded revisions:

```bash
node scripts/bootstrap-workspace.mjs
```

Preview the clones and checkouts without changing the filesystem:

```bash
node scripts/bootstrap-workspace.mjs --dry-run
```

Verify the manifest and any materialized sibling checkouts:

```bash
node scripts/check-workspace.mjs
```

## Rules

- Do not add sibling source trees as submodules of the coordinator.
- Do not commit sibling code into this repository.
- Update a sibling in its own repository first. Then update its exact
  revision in `workspace.yaml` in this coordinator repository.
- Private siblings are not required for public CI. Public bootstrap may
  skip a private sibling only when explicitly requested; the default
  bootstrap fails closed if a required private repository cannot be cloned.
- A fresh workspace must be reproducible from this manifest on another
  machine, subject to each sibling repository's access policy.

See `AGENTS.md` for the operating rules.
