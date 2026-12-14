// Boost X 13 Dec entry program.
// Validates POSTS.json beside this file (1-4 distinct X status addresses),
// then mirrors it byte-for-byte into the output directory next to a small
// deterministic index. Standard library only, no network, no clock, so
// repeated runs produce identical bytes.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

const raw = readFileSync(join(botDir, "POSTS.json"));
const parsed: unknown = JSON.parse(raw.toString("utf8"));

if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
  throw new Error("POSTS.json must be an object with a posts list");
}
const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("posts must list between 1 and 4 addresses");
}

const pattern =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const seen = new Set<string>();
const rows: string[] = [];
for (const entry of posts) {
  if (typeof entry !== "string") {
    throw new Error("every post address must be a string");
  }
  const match = pattern.exec(entry.trim());
  if (match === null) {
    throw new Error(`not an X status address: ${entry}`);
  }
  const id = match[4];
  if (seen.has(id)) {
    throw new Error(`duplicate post id: ${id}`);
  }
  seen.add(id);
  rows.push(`${id} @${match[3]} ${entry.trim()}`);
}
rows.sort();

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
writeFileSync(
  join(outputDir, "summary.txt"),
  `boost-x-daily-20261213-2000\ncount ${rows.length}\n${rows.join("\n")}\n`,
);
console.log(`mirrored ${rows.length} post address(es) to ${outputDir}`);
