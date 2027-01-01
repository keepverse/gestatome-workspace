// Shared, dependency-free parser/checker for workspace.yaml.
//
// The manifest intentionally uses a tiny, stable subset of YAML:
//   version: 1
//   name: <name>
//   repositories:
//     - id: ...
//       path: ...
//       remote: ...
//       ref: <40-char SHA>
//       role: ...
//       visibility: public|private
// Keeping the grammar this small avoids a YAML dependency and makes the
// reproducibility contract reviewable in diffs.

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const NAMESPACE_DIRS = new Set(["engines", "forks", "repos", "siblings"]);

export function workspaceRoot() {
  return resolve(join(dirname(fileURLToPath(import.meta.url).replace(/\\/g, "/")), ".."));
}

export function parseWorkspaceManifest(text) {
  const errors = [];
  const repos = [];
  let version = null;
  let name = null;
  let inRepositories = false;
  let current = null;

  const finish = () => {
    if (current) repos.push(current);
    current = null;
  };

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/\s+$/, "");
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    if (/^[A-Za-z0-9_-]+:/.test(line) && !line.startsWith(" ")) {
      finish();
      const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
      if (!m) continue;
      if (m[1] === "version") version = m[2];
      else if (m[1] === "name") name = m[2];
      else if (m[1] === "repositories") inRepositories = true;
      continue;
    }
    if (!inRepositories) continue;
    const item = line.match(/^\s*-\s+([A-Za-z0-9_-]+):\s*(.*)$/);
    if (item) {
      finish();
      current = { [item[1]]: item[2].trim() };
      continue;
    }
    const field = line.match(/^\s+([A-Za-z0-9_-]+):\s*(.*)$/);
    if (field && current) current[field[1]] = field[2].trim();
  }
  finish();

  if (version !== "1") errors.push(`workspace.yaml: version must be 1 (got ${version ?? "missing"}).`);
  if (!name) errors.push("workspace.yaml: name is required.");
  if (repos.length === 0) errors.push("workspace.yaml: repositories must contain at least one entry.");

  const ids = new Set();
  const paths = new Set();
  for (const repo of repos) {
    const label = repo.id ?? "(missing id)";
    for (const key of ["id", "path", "remote", "ref", "role", "visibility"]) {
      if (!repo[key]) errors.push(`workspace.yaml: repository ${label} is missing ${key}.`);
    }
    if (repo.id) {
      if (ids.has(repo.id)) errors.push(`workspace.yaml: duplicate repository id ${repo.id}.`);
      ids.add(repo.id);
    }
    if (repo.path) {
      if (paths.has(repo.path)) errors.push(`workspace.yaml: duplicate repository path ${repo.path}.`);
      paths.add(repo.path);
      if (repo.path.startsWith("/") || repo.path.includes("..") || repo.path.includes("\\")) {
        errors.push(`workspace.yaml: path ${repo.path} must be a relative POSIX path inside the workspace.`);
      }
      const first = repo.path.split("/")[0];
      if (NAMESPACE_DIRS.has(first)) {
        errors.push(`workspace.yaml: path ${repo.path} must be a sibling root, not a namespace such as engines/ or forks/ (use the repository name directly).`);
      }
    }
    if (repo.ref && !/^[0-9a-fA-F]{40}$/.test(repo.ref)) {
      errors.push(`workspace.yaml: repository ${label} ref must be a full 40-character commit SHA (got ${repo.ref}).`);
    }
    if (repo.remote && !/^https:\/\//.test(repo.remote)) {
      errors.push(`workspace.yaml: repository ${label} remote must be an https URL.`);
    }
    if (repo.visibility && !["public", "private"].includes(repo.visibility)) {
      errors.push(`workspace.yaml: repository ${label} visibility must be public or private.`);
    }
  }

  return { version, name, repositories: repos, errors };
}

export function loadWorkspaceManifest(root = workspaceRoot()) {
  const file = join(root, "workspace.yaml");
  if (!existsSync(file)) {
    return { manifest: null, errors: [`workspace.yaml is missing at ${file}.`] };
  }
  const parsed = parseWorkspaceManifest(readFileSync(file, "utf8"));
  return { manifest: parsed, errors: parsed.errors };
}

export function git(args, cwd) {
  const res = spawnSync("git", args, { cwd, encoding: "utf8" });
  return res.status === 0 ? res.stdout.trim() : null;
}
