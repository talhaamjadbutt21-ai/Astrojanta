/**
 * Lists the sentences a group of posts shares verbatim, so a rewrite can target exactly
 * the repeated prose instead of guessing. Companion to measure-repeats.mjs.
 *
 * Usage: node --experimental-strip-types scripts/shared-sentences.mjs <slug> <slug> ...
 */
import { POSTS } from "../apps/web/src/content/blog.ts";

const unlink = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

function prose(post) {
  const out = [post.intro];
  if (post.shortAnswer) out.push(post.shortAnswer.heading, post.shortAnswer.text);
  for (const b of post.body) {
    if (b.type === "p" || b.type === "h2" || b.type === "h3") out.push(b.text);
    else if (b.type === "ul") out.push(...b.items);
  }
  for (const f of post.faqs) out.push(f.q, f.a);
  return out.map(unlink);
}

const normalise = (t) =>
  t
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[^a-z0-9'\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const slugs = process.argv.slice(2);
const posts = slugs.map((s) => {
  const p = POSTS.find((x) => x.slug === s);
  if (!p) throw new Error(`Unknown slug: ${s}`);
  return p;
});

const byKey = new Map();
for (const p of posts) {
  for (const raw of prose(p).flatMap((t) => t.split(/(?<=[.?!])\s+/))) {
    const key = normalise(raw);
    if (key.length < 25) continue;
    if (!byKey.has(key)) byKey.set(key, { text: raw.trim(), slugs: new Set() });
    byKey.get(key).slugs.add(p.slug);
  }
}

const shared = [...byKey.values()]
  .filter((e) => e.slugs.size > 1)
  .sort((a, b) => b.slugs.size - a.slugs.size || b.text.length - a.text.length);

console.log(`${shared.length} sentences appear in more than one of: ${slugs.join(", ")}\n`);
for (const e of shared) {
  console.log(`[${e.slugs.size}: ${[...e.slugs].join(", ")}]`);
  console.log(`  ${e.text}\n`);
}
