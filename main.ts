// GRAVITY ORBIT — make.fun entry program.
//
// The entry itself is the X post named in POST.json. This program's only
// job is to carry that file into the house's output directory, byte for
// byte, so the grader can read the post's address from it.
//
// Runs on Node 22 with the standard library only. It takes no arguments,
// reads no network, and writes exactly one file: POST.json under the
// output directory (MAKEFUN_OUTPUT_DIR when set, /output otherwise).

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here);
const postPath = join(repoRoot, "POST.json");

// Fail loudly on a missing or malformed POST.json instead of shipping
// an empty output: a post the house cannot read scores nothing.
const raw = readFileSync(postPath, "utf8");
const parsed = JSON.parse(raw);
if (!parsed || typeof parsed.url !== "string" || !/^https:\/\/(x\.com|twitter\.com)\//.test(parsed.url)) {
  throw new Error("POST.json must hold {\"url\": \"https://x.com/<handle>/status/<id>\"}");
}
const statusId = parsed.url.match(/\/status\/(\d+)/);
if (!statusId) {
  throw new Error("POST.json url has no /status/<digits> id");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(postPath, join(outDir, "POST.json"));
console.log("copied POST.json -> " + join(outDir, "POST.json") + " (status " + statusId[1] + ")");
