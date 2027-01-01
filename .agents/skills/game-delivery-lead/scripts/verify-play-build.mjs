// SPDX-License-Identifier: AGPL-3.0-only
// Read only build identity. Never print instance details, headers or chat URLs.
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const [directory, expected, origin] = process.argv.slice(2);
if (!directory || !/^[0-9a-f]{12,40}$/i.test(expected) || !/^http:\/\/127\.0\.0\.1:\d{1,5}$/.test(origin)) {
  throw Error("Usage: node verify-play-build.mjs <release-dir> <commit:12-40 hex> http://127.0.0.1:<game-port>");
}
const { commit, buildId } = JSON.parse(await readFile(join(directory, "release.json"), "utf8"));
if (!/^[a-f0-9]{12,40}$/.test(commit) || !(commit.startsWith(expected) || expected.startsWith(commit)) ||
    !/^[a-f0-9]{64}$/.test(buildId)) throw Error("Unexpected release commit or build ID");
const url = new URL("/api/studio-game", origin);
if (url.port === "1234" || !url.port || url.origin !== origin) throw Error("Invalid game origin");
const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(5000) });
if (response.status !== 200) throw Error("Game identity unavailable, HTTP " + response.status);
const live = await response.json();
if (live?.build !== buildId) throw Error("Game server and release build IDs differ");
console.log(JSON.stringify({ checkedAt: new Date().toISOString(), commit, buildId }));
