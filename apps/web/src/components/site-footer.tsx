import Link from "next/link";
import { CLUSTERS, postsFor } from "@/content/clusters";
import { BRAND_PROFILES } from "@/lib/site";
import { Logo } from "./logo";
import { ProductHuntBadge } from "./product-hunt-badge";

const TOOLS = [
  { href: "/tools", label: "All tools" },
  { href: "/kundli", label: "Free Janam Kundli" },
  { href: "/matching", label: "Kundli matching" },
  { href: "/manglik", label: "Manglik calculator" },
  { href: "/moon-sign", label: "Moon sign & Nakshatra" },
  { href: "/sade-sati", label: "Sade Sati" },
  { href: "/mahadasha", label: "Mahadasha" },
  { href: "/ai-astrologer", label: "AI Astrologer chat" },
];

const COMPANY = [
  { href: "/about", label: "About" },
  { href: "/about-methodology", label: "Methodology" },
  { href: "/editorial-policy", label: "Editorial policy" },
  { href: "/contact", label: "Contact" },
  { href: "/sitemap", label: "Sitemap" },
];

const ACCOUNT = [
  { href: "/login", label: "Sign in" },
  { href: "/register", label: "Create account" },
  { href: "/pricing", label: "Pro account" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

/** One pillar guide per topic cluster, so the footer always links a hub for every topic. */
const pillars = CLUSTERS.flatMap((cluster) => {
  const [post] = postsFor(cluster.slugs.slice(0, 1));
  return post ? [{ cluster, post }] : [];
});

function FooterLinks({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-ink">{title}</p>
      <ul className="space-y-2 text-sm text-muted">
        {links.map((l) => (
          <li key={l.href}>
            <Link className="hover:text-ink" href={l.href}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/8">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Accurate Vedic Kundli, explained by an AI astrologer in your own language — instant, private and affordable.
          </p>
          <ProductHuntBadge lazy className="inline-block" />
          <p className="text-sm text-muted">
            Follow Astrojanta:{" "}
            {BRAND_PROFILES.map((p, i) => (
              <span key={p.url}>
                {i > 0 && " · "}
                <a
                  className="text-gold-300/90 underline underline-offset-2 hover:text-gold-200"
                  href={p.url}
                  rel="me noopener"
                  target="_blank"
                >
                  {p.label}
                </a>
              </span>
            ))}
          </p>
        </div>
        <FooterLinks title="Tools" links={TOOLS} />
        <div>
          <p className="mb-3 text-sm font-semibold text-ink">Guides</p>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <Link className="hover:text-ink" href="/blog">
                All guides
              </Link>
            </li>
            {pillars.map(({ cluster, post }) => (
              <li key={cluster.id}>
                <Link className="hover:text-ink" href={`/blog/${post.slug}`}>
                  {cluster.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <FooterLinks title="Company" links={COMPANY} />
        <FooterLinks title="Account" links={ACCOUNT} />
      </div>
      <div className="border-t border-white/8">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs leading-relaxed text-muted/80 sm:px-6">
          Astrology offers guidance and reflection, not certainty. Astrojanta is not a substitute for medical, legal,
          financial or psychological advice. In distress? Call Tele-MANAS 14416 (India, 24×7, free).{" "}
          <Link className="text-gold-300/90 underline underline-offset-2 hover:text-gold-200" href="/privacy">
            Privacy
          </Link>
          {" · "}
          <Link className="text-gold-300/90 underline underline-offset-2 hover:text-gold-200" href="/terms">
            Terms
          </Link>
          {" · "}
          <Link className="text-gold-300/90 underline underline-offset-2 hover:text-gold-200" href="/disclaimer">
            Disclaimer
          </Link>
          {" · "}
          <Link className="text-gold-300/90 underline underline-offset-2 hover:text-gold-200" href="/editorial-policy">
            Editorial policy
          </Link>
          . © {new Date().getFullYear()} Astrojanta.
        </p>
      </div>
    </footer>
  );
}
