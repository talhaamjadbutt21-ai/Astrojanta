/**
 * Shared blog post shapes. Kept separate so individual post modules can import
 * the type without a circular runtime dependency on `blog.ts`.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id?: string }
  | { type: "h3"; text: string; id?: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  /**
   * A worked example rendered live by `@astrojanta/astro` (see components/worked-example.tsx).
   * The figures are the engine's own output, so a post never hard-codes chart numbers.
   */
  | { type: "example"; example: "kundli" | "gunMilan"; heading?: string };

export type Post = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  keyword: string;
  published: string; // ISO date
  updated: string;
  /**
   * Answer-first block rendered above the intro, for guides whose intro opens with a story.
   * Use it instead of a "Short answer" heading inside `body`, so the answer is the first thing read.
   */
  shortAnswer?: { heading: string; text: string };
  intro: string;
  body: Block[];
  faqs: { q: string; a: string }[];
};
