// Boost X entrypoint for boost-x-daily-20261225-2000.
//
// The scoring side only needs the list of quote-post URLs, so this
// program does one small, deterministic job: read POSTS.json from the
// bot directory, check that it names between one and four X status
// URLs, then copy the file unchanged into the output directory.
// It uses Node's standard library only and touches neither the
// network nor the clock, so repeated runs produce identical bytes.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

// A status URL is https://x.com/<handle>/status/<numeric id> and
// nothing else: no query string, no trailing path, no other host.
const STATUS_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail(`cannot read ${sourcePath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch {
  fail("POSTS.json is not valid JSON");
}

const posts = (parsed as { posts?: unknown })?.posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must be an object with a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`expected 1 to 4 post URLs, found ${posts.length}`);
}
for (const entry of posts) {
  if (typeof entry !== "string" || !STATUS_URL.test(entry)) {
    fail(`not an X status URL: ${JSON.stringify(entry)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  fail("post URLs must be distinct");
}

// Validation passed: hand the original file over byte-for-byte so
// whatever formatting the author chose is preserved exactly.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
console.log(`copied ${posts.length} post URL(s) to ${targetPath}`);
