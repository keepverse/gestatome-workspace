# Working in the GestaTome workspace coordinator

This repository is a thin coordinator, modeled on the Keepverse root: it
holds coordination documentation only. Every sibling below is an
independent Git repository.

## Hard rules

- **No submodules and no workspace pin manifest.** Do not add siblings as
  submodules, and do not invent a coordinator-owned pin/bootstrap system.
  Each sibling resolves its own dependencies and releases.
- **No coordinator CI, by design.** This repo is docs only; correctness is
  checked by the product repo's guards and by reviewers following the
  README. Do not add a workflow here to fake workspace coverage.
- **Keepverse is a nested workspace, not a sibling.** `gk-workflow` is
  itself the coordinator root; the nine `gk-*` repositories live inside
  `gk-workflow/`, exactly as in the real Keepverse tree. The directory
  keeps the repository's own name so a plain clone needs no rename. Never flatten them
  to this coordinator's root, and never represent Keepverse by `gk-core`
  alone.
- **No sibling source in this repository.** Sibling directories are named
  in `.gitignore` and must never be copied or committed here.
- **Each sibling owns its lifecycle.** History, branches, CI, tests,
  releases, and access rules live in that sibling repository.
- **Explore, reason, plan, then act.** Read the owning repo's own guides
  before changing integration assumptions; do not infer one system's
  model from a single folder.
- **Docs and code tokens are English.** No secrets, local paths, saves,
  credentials, or private prompts in this repository.

## Decisions

Product architecture decisions belong to the owning sibling repository.
The operational workspace standard (layout, clone commands, work
branches) lives in this coordinator's `README.md` — it is the single
home for it. Durable architecture rationale is recorded as ADRs in
`gestatome/docs/adr/` and linked, never restated here.
