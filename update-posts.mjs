// Rewrite POSTS.json from the URLs passed on the command line.
//
// Usage: node update-posts.mjs <url> [url ...]   (1 to 4 URLs)
//
// Every argument must be an https://x.com/<handle>/status/<id> URL
// and all of them must differ. Validation happens before anything is
// written, so a bad invocation leaves the existing POSTS.json intact.

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const STATUS_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
const urls = process.argv.slice(2);

function fail(message) {
  console.error(`update-posts.mjs: ${message}`);
  process.exit(1);
}

if (urls.length < 1 || urls.length > 4) {
  fail(`expected 1 to 4 URLs, got ${urls.length}`);
}
for (const url of urls) {
  if (!STATUS_URL.test(url)) {
    fail(`not an X status URL: ${url}`);
  }
}
if (new Set(urls).size !== urls.length) {
  fail("URLs must be distinct");
}

const target = join(dirname(fileURLToPath(import.meta.url)), "POSTS.json");
writeFileSync(target, `${JSON.stringify({ posts: urls }, null, 2)}\n`);
console.log(`wrote ${urls.length} post URL(s) to ${target}`);
