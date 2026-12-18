/**
 * One-off helper: applies exact string replacements inside a single post's slice of
 * content/blog.ts, so a phrase shared by sibling posts can be reworded in one month
 * without touching the others. Each edit must match exactly once inside the slice.
 *
 * Usage: node scripts/rewrite-scoped.mjs <edits.json>
 * where edits.json is [{ "slug": "...", "from": "...", "to": "..." }, ...]
 */
import { readFileSync, writeFileSync } from "node:fs";

const FILE = new URL("../apps/web/src/content/blog.ts", import.meta.url);
const edits = JSON.parse(readFileSync(process.argv[2], "utf8"));
let src = readFileSync(FILE, "utf8");

/** Byte range of one post literal: from `slug: "<slug>"` to the next top-level `const ... : Post = {`. */
function sliceOf(text, slug) {
  const start = text.indexOf(`  slug: "${slug}",`);
  if (start === -1) throw new Error(`slug not found: ${slug}`);
  const next = text.indexOf("\nconst ", start);
  const end = next === -1 ? text.indexOf("\nexport const POSTS", start) : next;
  return [start, end === -1 ? text.length : end];
}

for (const { slug, from, to } of edits) {
  const [start, end] = sliceOf(src, slug);
  const body = src.slice(start, end);
  const hits = body.split(from).length - 1;
  if (hits !== 1) throw new Error(`${slug}: expected 1 match, found ${hits} for ${JSON.stringify(from.slice(0, 60))}`);
  src = src.slice(0, start) + body.replace(from, to) + src.slice(end);
}

writeFileSync(FILE, src);
console.log(`Applied ${edits.length} scoped edits.`);
