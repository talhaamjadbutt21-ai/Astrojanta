import Link from "next/link";
import { FOUNDER, SITE_NAME } from "@/lib/site";

/**
 * "About the author" box closing every guide.
 *
 * Deliberately contains no qualifications, titles or photograph: the only claims here are
 * ones the owner has confirmed — that he founded Astrojanta, that he writes and maintains
 * the guides and the calculation engine, and where to reach him.
 */
export function AuthorBox() {
  return (
    <section className="glass mt-14 rounded-3xl px-6 py-6" aria-labelledby="about-the-author">
      <p className="text-xs uppercase tracking-wider text-muted">About the author</p>
      <h2 id="about-the-author" className="mt-1 font-display text-xl font-semibold tracking-tight">
        {FOUNDER.name}
      </h2>
      <p className="mt-3 leading-relaxed text-muted">
        {FOUNDER.name} founded {SITE_NAME} and runs it on his own. He wrote the Vedic calculation engine behind the free
        Kundli, matching, Manglik and Moon sign tools, and he writes and revises every guide on this site. Panchang
        dates are cross-checked against named almanacs before publishing, and corrections are made in the open.
      </p>
      <p className="mt-3 text-sm text-muted">
        <Link href="/about" className="underline underline-offset-4 hover:text-ink">
          About {SITE_NAME}
        </Link>{" "}
        ·{" "}
        <a
          href={FOUNDER.linkedin}
          rel="me noopener"
          target="_blank"
          className="underline underline-offset-4 hover:text-ink"
        >
          LinkedIn
        </a>{" "}
        ·{" "}
        <Link href="/about-methodology" className="underline underline-offset-4 hover:text-ink">
          How we calculate
        </Link>{" "}
        ·{" "}
        <Link href="/editorial-policy" className="underline underline-offset-4 hover:text-ink">
          Editorial policy
        </Link>{" "}
        ·{" "}
        <Link href="/contact" className="underline underline-offset-4 hover:text-ink">
          Report a mistake
        </Link>
      </p>
    </section>
  );
}
