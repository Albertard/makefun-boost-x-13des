// Boost X, 13 December edition.
// Reads POSTS.json next to this program, checks that it names one to four
// different X status addresses, and copies it unchanged into the output
// folder together with a sorted index. Node standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const programDir = dirname(fileURLToPath(import.meta.url));
const inputDir = process.env.MAKEFUN_BOT_DIR ?? programDir;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(programDir, "out");

const sourceBytes = readFileSync(join(inputDir, "POSTS.json"));
const document: unknown = JSON.parse(sourceBytes.toString("utf8"));

function fail(message: string): never {
  throw new Error(message);
}

if (typeof document !== "object" || document === null) {
  fail("POSTS.json must hold a JSON object");
}
const listed = (document as Record<string, unknown>).posts;
if (!Array.isArray(listed)) {
  fail("POSTS.json needs a posts array");
}
if (listed.length === 0 || listed.length > 4) {
  fail("posts must contain from one to four addresses");
}

const statusAddress =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const idsAlreadySeen = new Set<string>();
const indexLines: string[] = [];

for (const item of listed) {
  if (typeof item !== "string") {
    fail("each entry in posts must be text");
  }
  const address = item.trim();
  const parts = statusAddress.exec(address);
  if (parts === null) {
    fail(`not an X status address: ${item}`);
  }
  const handle = parts[1];
  const statusId = parts[2];
  if (idsAlreadySeen.has(statusId)) {
    fail(`the same status appears twice: ${statusId}`);
  }
  idsAlreadySeen.add(statusId);
  indexLines.push(`${statusId} by @${handle} at ${address}`);
}
// Numeric order keeps the index stable even when ids differ in length.
indexLines.sort((left, right) => {
  const leftId = BigInt(left.split(" ")[0]);
  const rightId = BigInt(right.split(" ")[0]);
  return leftId < rightId ? -1 : leftId > rightId ? 1 : 0;
});

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), sourceBytes);
const indexText = [
  "boost-x-daily-20261213-2000",
  `posts listed: ${indexLines.length}`,
  ...indexLines,
  "",
].join("\n");
writeFileSync(join(outputDir, "summary.txt"), indexText);
console.log(`mirrored ${indexLines.length} post address(es) to ${outputDir}`);
