#!/usr/bin/env node
// Materialize sibling repositories at the exact revisions recorded in
// workspace.yaml. Sibling directories are independent Git repositories;
// this coordinator never copies or commits their source.
//
// Usage:
//   node scripts/bootstrap-workspace.mjs [--dry-run] [--skip-private]
//   node scripts/bootstrap-workspace.mjs --check
//
// Exit code 0 means every requested sibling is present at its pinned SHA.

import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { loadWorkspaceManifest, workspaceRoot } from "./workspace-manifest.mjs";

const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");
const skipPrivate = args.has("--skip-private");
const checkOnly = args.has("--check");
const root = workspaceRoot();
const { manifest, errors } = loadWorkspaceManifest(root);

function run(args, cwd = root) {
  const res = spawnSync("git", args, { cwd, encoding: "utf8" });
  if (res.status !== 0) {
    throw new Error(`git ${args.join(" ")} failed${res.stderr ? `: ${res.stderr.trim()}` : ""}`);
  }
  return res.stdout.trim();
}

function headOf(path) {
  const res = spawnSync("git", ["rev-parse", "HEAD"], { cwd: path, encoding: "utf8" });
  return res.status === 0 ? res.stdout.trim() : null;
}

if (errors.length > 0) {
  for (const e of errors) console.error(`ERROR: ${e}`);
  process.exit(1);
}

for (const repo of manifest.repositories) {
  const target = join(root, repo.path);
  const present = existsSync(join(target, ".git"));
  if (repo.visibility === "private" && skipPrivate) {
    console.log(`SKIP private ${repo.id} (${repo.path})`);
    continue;
  }
  if (dryRun) {
    console.log(`${present ? "CHECKOUT" : "CLONE"} ${repo.id} -> ${repo.path} @ ${repo.ref.slice(0, 12)}`);
    continue;
  }
  try {
    if (!present) {
      console.log(`CLONE ${repo.id} -> ${repo.path}`);
      run(["clone", repo.remote, target]);
    }
    if (checkOnly) {
      const head = headOf(target);
      if (head?.toLowerCase() !== repo.ref.toLowerCase()) {
        console.error(`ERROR: ${repo.id} HEAD ${head?.slice(0, 12) ?? "missing"} != manifest ${repo.ref.slice(0, 12)}.`);
        process.exitCode = 1;
      } else {
        console.log(`OK ${repo.id} @ ${repo.ref.slice(0, 12)}`);
      }
      continue;
    }
    const dirty = run(["status", "--porcelain"], target);
    if (dirty) {
      console.error(`ERROR: ${repo.id} has uncommitted changes; refusing to move its checkout. Commit or stash inside ${repo.path} first.`);
      process.exitCode = 1;
      continue;
    }
    run(["fetch", "--quiet", "origin"], target);
    run(["checkout", "--quiet", repo.ref], target);
    console.log(`OK ${repo.id} @ ${repo.ref.slice(0, 12)}`);
  } catch (error) {
    console.error(`ERROR: ${repo.id}: ${error.message}`);
    process.exitCode = 1;
  }
}

process.exit(process.exitCode ?? 0);
