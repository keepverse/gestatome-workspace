# Working in the GestaTome workspace coordinator

This repository is the thin coordinator (`gestatome-workspace`), modeled on
the Keepverse root: it holds coordination documentation only. Every
sibling below is an independent Git repository. Workspace-wide rules
live here, not in any sibling: this file governs all of them.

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
- **Keep entropy down.** The project stays small; managing it is not the
  work.
  - **Work lands on `main`.** Commit there directly. Open a branch only
    when `main` would break meanwhile, one per task, and merge it and
    delete it (local and remote) in that same task.
  - **A merged branch is deleted.** The only lasting branches are `main`,
    deliberate release branches, and `keepverse/dev` in the two forks.
  - **Effort goes into the product.** Fix a wrong document in place; do
    not add plans, reports or second copies of a rule. Run the tests that
    cover the change, not every suite.
- **Each sibling owns its lifecycle.** History, branches, CI, tests,
  releases, and access rules live in that sibling repository.
- **Explore, reason, plan, then act.** Read the owning repo's own guides
  before changing integration assumptions; do not infer one system's
  model from a single folder.
- **Docs and code tokens are English.** No secrets, local paths, saves,
  credentials, or private prompts in this repository.
- **Commit + push in every touched repo when a task is done.** This
  workspace has many repos; editing one sibling and leaving it unpushed
  is unfinished work. Every repo the task touched must end clean
  (`git status` clean for owned files) **and pushed** to its own remote;
  verify with `git ls-remote` that remote HEAD matches the local commit.
  Push failure in any touched repo → report the commit and the error,
  never "done". Exempt only on explicit instruction or genuine block.
  Fresh-clone sufficiency applies per repo: no sibling may depend on
  unpushed local state in another sibling.

## Decisions

Product architecture decisions belong to the owning sibling repository.
The product-facing introduction lives in this coordinator's `README.md`;
the operational workspace standard (layout, clone commands, work
branches) lives in `docs/setup.md` — it is the single home for it.
Durable architecture rationale is recorded as ADRs in
`gestatome/docs/adr/` and linked, never restated here.
