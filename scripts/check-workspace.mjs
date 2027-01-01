#!/usr/bin/env node
// Workspace coordinator guard.
//
// Verifies that this repository remains a coordinator rather than slowly
// becoming a monorepo or submodule host:
//   1. workspace.yaml is valid and every ref is an exact SHA.
//   2. No .gitmodules exists and no tracked file collides with a sibling path.
//   3. Any materialized sibling is an independent Git repository at the
//      manifest revision. Absent siblings are warnings here because public
//      CI must not require private checkouts; bootstrap is fail-closed.

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { loadWorkspaceManifest, git, workspaceRoot } from "./workspace-manifest.mjs";

const root = workspaceRoot();
const errors = [];
const warnings = [];
const { manifest, errors: manifestErrors } = loadWorkspaceManifest(root);
errors.push(...manifestErrors);

if (existsSync(join(root, ".gitmodules"))) {
  errors.push(".gitmodules exists — this coordinator must not use submodules. Use sibling repositories recorded in workspace.yaml.");
}

const tracked = git(["ls-files"], root);
if (tracked !== null) {
  const trackedPaths = new Set(tracked.split(/\r?\n/).filter(Boolean));
  for (const file of trackedPaths) {
    if (file.startsWith(".git/modules/")) {
      errors.push(`Tracked submodule metadata found: ${file}.`);
    }
  }
  if (manifest) {
    for (const repo of manifest.repositories) {
      const prefix = `${repo.path}/`;
      const collision = [...trackedPaths].find((p) => p === repo.path || p.startsWith(prefix));
      if (collision) {
        errors.push(`Tracked file ${collision} collides with sibling repository ${repo.id} at ${repo.path}. Sibling source must not be committed to the coordinator.`);
      }
    }
  }
} else {
  warnings.push("Not a Git worktree or git ls-files is unavailable; tracked-file collision check skipped.");
}

if (manifest) {
  for (const repo of manifest.repositories) {
    const target = join(root, repo.path);
    if (!existsSync(join(target, ".git"))) {
      warnings.push(`${repo.id} is not materialized at ${repo.path}; run node scripts/bootstrap-workspace.mjs${repo.visibility === "private" ? " (private access required)" : ""}.`);
      continue;
    }
    const head = git(["rev-parse", "HEAD"], target);
    if (!head) {
      errors.push(`${repo.id} at ${repo.path} is not a readable Git repository.`);
      continue;
    }
    if (head.toLowerCase() !== repo.ref.toLowerCase()) {
      errors.push(`${repo.id} HEAD ${head.slice(0, 12)} != workspace.yaml ${repo.ref.slice(0, 12)}.`);
    }
    const dirty = git(["status", "--porcelain"], target);
    if (dirty) {
      errors.push(`${repo.id} at ${repo.path} has uncommitted changes. Commit or stash inside that sibling repository first.`);
    }
  }
}

for (const w of warnings) console.warn(`WARN: ${w}`);
if (errors.length > 0) {
  for (const e of errors) console.error(`ERROR: ${e}`);
  console.error(`\n${errors.length} workspace problem(s).`);
  process.exit(1);
}
console.log(`OK: workspace manifest valid (${manifest?.repositories.length ?? 0} repositories).`);
