# Working in the GestaTome workspace coordinator

This repository is a workspace coordinator, not a product repository. It
holds only `workspace.yaml`, bootstrap/check scripts, and coordination
docs. Sibling repositories remain independent Git repositories.

## Hard rules

- **No submodules.** Do not add Keepverse siblings, `marinara-engine`,
  `vcmi`, or `gestatome` as submodules of this coordinator.
- **Keepverse is the whole sibling set.** Never represent Keepverse by
  `gk-core` alone; the workspace includes `gk-workflow`, `gk-web`,
  `gk-forge`, `gk-fusion`, `gk-data`, `gk-content`, `gk-assets`,
  `gk-tests`, and `gk-vcmi` beside `gk-core`.
- **No sibling source in git.** Sibling directories are ignored here. Never
  `git add` a sibling tree or copy its code into the coordinator.
- **Manifest is the reproducibility contract.** `workspace.yaml` records
  each sibling's remote, relative path, role, visibility, and exact commit.
  A pin bump is one coordinator commit after the sibling change exists in
  the sibling repository.
- **Each sibling owns its lifecycle.** Build, test, CI, release, branching,
  and history live in that sibling repository. The coordinator must not
  duplicate another repo's workflow or gate list.
- **Private means fail closed.** Public CI verifies the manifest without
  cloning private siblings. Local bootstrap requires credentials for
  private siblings and must report the missing repository by name.
- **Docs and code tokens are English.** No secrets, local paths, saves,
  credentials, or private prompts in this repository.

## Commands

```bash
node scripts/bootstrap-workspace.mjs --dry-run
node scripts/bootstrap-workspace.mjs
node scripts/check-workspace.mjs
```

## Decisions

Architecture changes to the workspace layout require an ADR in
`gestatome/docs/adr/` or a successor coordinator decision record linked from
the manifest change. Product architecture decisions belong to the owning
sibling repository.
