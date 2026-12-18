/**
 * Measures how much prose a group of blog posts shares with its siblings, the way the
 * AdSense audit did: percentage of words sitting in sentences that appear verbatim in a
 * sibling post, plus pairwise 5-word shingle containment.
 *
 * Tables are excluded on purpose — sourced dates, times, nakshatras and tithis are meant
 * to be identical in shape across months and must never be reworded.
 *
 * Usage: node --experimental-strip-types scripts/measure-repeats.mjs <slug> <slug> ...
 */
import { POSTS } from "../apps/web/src/content/blog.ts";

const SHINGLE = 5;

const unlink = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/** Visible prose of a post: intro, short answer, headings, paragraphs, list items and FAQs. */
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

function sentences(post) {
  return prose(post)
    .flatMap((t) => t.split(/(?<=[.?!])\s+/))
    .map(normalise)
    .filter((s) => s.length >= 25);
}

function shingles(post) {
  const words = normalise(prose(post).join(" ")).split(" ");
  const set = new Set();
  for (let i = 0; i + SHINGLE <= words.length; i++) set.add(words.slice(i, i + SHINGLE).join(" "));
  return set;
}

const slugs = process.argv.slice(2);
if (slugs.length < 2) {
  console.error("Give at least two slugs.");
  process.exit(1);
}

const posts = slugs.map((s) => {
  const p = POSTS.find((x) => x.slug === s);
  if (!p) throw new Error(`Unknown slug: ${s}`);
  return p;
});

const sents = new Map(posts.map((p) => [p.slug, sentences(p)]));
const shings = new Map(posts.map((p) => [p.slug, shingles(p)]));

console.log("Verbatim sentences shared with at least one sibling (share of the page's words):");
for (const p of posts) {
  const others = new Set(posts.filter((o) => o.slug !== p.slug).flatMap((o) => sents.get(o.slug)));
  const mine = sents.get(p.slug);
  const total = mine.reduce((n, s) => n + s.split(" ").length, 0);
  const shared = mine.filter((s) => others.has(s));
  const sharedWords = shared.reduce((n, s) => n + s.split(" ").length, 0);
  const pct = total === 0 ? 0 : (sharedWords / total) * 100;
  console.log(
    `  ${p.slug.padEnd(32)} ${pct.toFixed(1).padStart(5)}%  (${shared.length}/${mine.length} sentences, ${sharedWords}/${total} words)`,
  );
}

console.log(`\nPairwise ${SHINGLE}-word shingle containment (|A∩B| / |A|):`);
for (const a of posts) {
  for (const b of posts) {
    if (a.slug === b.slug) continue;
    const A = shings.get(a.slug);
    const B = shings.get(b.slug);
    let hit = 0;
    for (const s of A) if (B.has(s)) hit++;
    console.log(`  ${a.slug.padEnd(32)} in ${b.slug.padEnd(32)} ${((hit / A.size) * 100).toFixed(1).padStart(5)}%`);
  }
}
