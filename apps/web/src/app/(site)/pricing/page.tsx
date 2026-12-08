import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DataTable } from "@/components/data-table";
import { JsonLd } from "@/components/json-ld";
import { UpdatedOn } from "@/components/updated-on";
import { breadcrumbJsonLd, webApplicationJsonLd } from "@/lib/site";
import { ProRequest } from "./pro-request";

export const metadata: Metadata = {
  title: "Pricing — Free vs Pro AI Astrologer",
  description:
    "Astrojanta Pro: $2.99/month or $29.99/year for 6 daily attempts on every tool. Request a payment link by email — no card checkout on the site.",
  alternates: { canonical: "/pricing" },
  robots: { index: true },
};

const UPDATED = "2026-12-08";

const FREE = [
  "Janam Kundli, Navamsa and dasha",
  "Kundli matching (Guna Milan)",
  "Manglik and Moon-sign calculators",
  "No sign-up needed: 1 Kundli and 3 attempts per other tool per day",
  "AI astrologer chat with a free account",
  "2 attempts per tool per day (including chat) after sign-up",
];

const PRO = [
  "Everything in Free",
  "6 attempts per tool per day (Kundli, matching, Manglik, Moon sign, chat)",
  "Priority answers during peak hours",
  "Detailed reports when they launch",
  "Pay via a personal payment link (email request)",
];

/** The daily limits the API actually enforces, per tool and per plan. */
const LIMITS = [
  ["Janam Kundli", "1 a day", "2 a day", "6 a day"],
  ["Kundli matching", "3 a day", "2 a day", "6 a day"],
  ["Manglik calculator", "3 a day", "2 a day", "6 a day"],
  ["Moon sign & Nakshatra", "3 a day", "2 a day", "6 a day"],
  ["AI astrologer chat", "Account needed", "2 a day", "6 a day"],
];

const FAQS = [
  {
    q: "Do I have to pay to use Astrojanta?",
    a: "No. The Kundli, matching, Manglik and Moon sign tools work without an account at all, and the AI astrologer chat is free with a free account. Pro only raises how many times a day you can run each tool.",
  },
  {
    q: "What counts as one attempt?",
    a: "One calculation or one AI answer. Reading a result again, scrolling back through a chat or opening a saved chart costs nothing. If an AI answer fails before it reaches you — a model error or a timeout — the attempt is released and does not count against your day.",
  },
  {
    q: "When do the daily limits reset?",
    a: "At midnight UTC, which is 5:30 AM IST. Limits are counted per tool, so using up your Kundli attempts does not stop you from running Kundli matching the same day.",
  },
  {
    q: "How do I pay? Is there a card checkout?",
    a: "There is no card checkout on the site. You send the Pro request form above, we email you a payment link, and once the payment is done your account is switched to Pro by hand.",
  },
  {
    q: "How long does Pro last, and does it auto-renew?",
    a: "Monthly Pro runs for 31 days and yearly Pro for 366 days from the day it is activated. If you renew while Pro is still active, the new period is added to the end of the current one. Nothing auto-renews and no card is stored, so there is no subscription to cancel — Pro simply lapses and your account goes back to the free limits.",
  },
  {
    q: "How do I cancel?",
    a: "There is nothing to cancel. Because there is no stored card and no recurring charge, Pro ends on its own at the end of the period you paid for.",
  },
  {
    q: "Can I get a refund?",
    a: "Refunds are handled case by case over email, as set out in our Terms of Use. Write from your account email with your payment reference and what went wrong.",
  },
  {
    q: "Does Pro make the astrology more accurate?",
    a: "No, and we would not claim it did. Every plan uses exactly the same calculation engine and the same AI astrologer. Pro buys more attempts a day, nothing else.",
  },
  {
    q: "Is Pro a consultation with a human astrologer?",
    a: "No. Astrojanta is a self-service tool: a calculated chart plus an AI that interprets it. We do not sell readings, gemstones, yantras or pujas.",
  },
];

/** Free and Pro are plans of the one web app, so this repeats the home page's `WebApplication` node. */
const jsonLd = [
  { "@context": "https://schema.org", ...webApplicationJsonLd },
  breadcrumbJsonLd([
    { path: "/", name: "Home" },
    { path: "/pricing", name: "Pricing" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function PricingPage() {
  const h2 = "font-display text-2xl font-semibold tracking-tight sm:text-3xl";
  const p = "mt-4 leading-relaxed text-muted";
  const a = "text-gold-200 underline underline-offset-4 hover:text-gold-400";

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
      <JsonLd data={jsonLd} />
      <Breadcrumbs current="Pricing" className="mx-auto max-w-3xl" />
      <header className="mx-auto mt-6 max-w-2xl text-center">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Pay only if you <span className="text-gradient-gold">keep asking</span>
        </h1>
        <p className="mt-4 text-ink/90">
          Every tool is free to use within a daily limit.{" "}
          <strong>Astrojanta Pro costs $2.99 a month or $29.99 a year</strong>, and raises that limit to 6 attempts a
          day on every tool.
        </p>
        <p className="mt-4 text-muted">
          Signed-out visitors get 1 Kundli and 3 attempts on each other chart tool every day. A free account gets 2 per
          tool, including AI chat. Pro gets 6 on every tool.
        </p>
        <UpdatedOn date={UPDATED} className="mt-4" />
      </header>

      <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
        <article className="glass rounded-3xl p-6 sm:p-8">
          <p className="text-xs uppercase tracking-wider text-muted">Free</p>
          <p className="mt-2 font-display text-4xl">$0</p>
          <p className="mt-1 text-sm text-muted">Forever, no card</p>
          <ul className="mt-6 grid gap-2.5 text-sm">
            {FREE.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold-400" />
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-3xl border border-gold-400/40 bg-gold-400/8 p-6 sm:p-8">
          <p className="text-xs uppercase tracking-wider text-gold-300">Pro</p>
          <p className="mt-2 font-display text-4xl">
            $2.99<span className="text-lg text-muted">/mo</span>
          </p>
          <p className="mt-1 text-sm text-muted">or $29.99/year (save two months)</p>
          <ul className="mt-6 grid gap-2.5 text-sm">
            {PRO.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold-400" />
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>

      <div className="mx-auto mt-14 max-w-xl">
        <h2 className="text-center font-display text-2xl sm:text-3xl">Request Pro</h2>
        <ProRequest />
      </div>

      <article className="mx-auto mt-20 max-w-3xl text-left">
        <section>
          <h2 className={h2}>Daily limits, tool by tool</h2>
          <p className={p}>
            Limits are counted separately for each tool, so a day spent on Kundli matching does not use up your Manglik
            checks. Every count resets at midnight UTC — 5:30 AM IST.
          </p>
          <DataTable head={["Tool", "Without an account", "Free account", "Pro"]} rows={LIMITS} rowHeader />
          <p className={p}>
            One attempt means one calculation or one AI answer. Reading the result again, scrolling back through an old
            chat or opening a chart you already made costs nothing. If an AI answer fails before it reaches you, the
            attempt is given back automatically.
          </p>
        </section>

        <section className="mt-12">
          <h2 className={h2}>What Pro actually changes</h2>
          <p className={p}>
            Pro raises every tool to six attempts a day. That is the whole difference in the maths: the{" "}
            <Link href="/kundli" className={a}>
              Kundli
            </Link>
            ,{" "}
            <Link href="/matching" className={a}>
              matching
            </Link>
            ,{" "}
            <Link href="/manglik" className={a}>
              Manglik
            </Link>{" "}
            and{" "}
            <Link href="/moon-sign" className={a}>
              Moon sign
            </Link>{" "}
            tools run the same calculation engine on every plan, and the{" "}
            <Link href="/ai-astrologer" className={a}>
              AI astrologer
            </Link>{" "}
            reads the same chart with the same instructions. Pro does not unlock a &ldquo;better&rdquo; chart, a more
            accurate reading or a different astrologer, and we will not pretend otherwise.
          </p>
          <p className={p}>
            It is worth it if you are working through several charts — comparing rishtas, checking a whole family, or
            following up with the AI until a question is properly answered. If you make one Kundli and read it, the free
            tier is genuinely enough.
          </p>
        </section>

        <section className="mt-12">
          <h2 className={h2}>How to get Pro</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-muted">
            <li>Send the request form above with your name, the email on your account and the plan you want.</li>
            <li>We reply by email with a payment link for that plan.</li>
            <li>After the payment goes through, your account is switched to Pro by hand — usually the same day.</li>
            <li>Sign in and the higher limits are active; your dashboard shows the date Pro runs until.</li>
          </ol>
          <p className={p}>
            There is deliberately no card checkout on the site, which is why this step is manual. It also means
            Astrojanta never stores a card number.
          </p>
        </section>

        <section className="mt-12">
          <h2 className={h2}>Billing, renewal and cancellation</h2>
          <p className={p}>
            Monthly Pro runs for 31 days and yearly Pro for 366 days from the day it is activated. Renewing while Pro is
            still active adds the new period to the end of the current one, so no paid days are lost.
          </p>
          <p className={p}>
            Nothing auto-renews. There is no stored card and no recurring charge, so there is no subscription to cancel
            — when the period ends, the account simply goes back to the free limits, and your saved charts and
            conversations stay where they are. Refunds are handled case by case over email, as described in our{" "}
            <Link href="/terms" className={a}>
              Terms of Use
            </Link>
            ; write from your account address with your payment reference.
          </p>
          <p className={p}>
            Prices are shown in US dollars and may change for new purchases. A change never affects a period you have
            already paid for.
          </p>
        </section>

        <section className="mt-12">
          <h2 className={h2}>Frequently asked questions</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="glass rounded-2xl px-5 py-4">
                <summary className="cursor-pointer font-medium">{f.q}</summary>
                <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <p className={p}>
            Still unsure? Ask on the{" "}
            <Link href="/contact" className={a}>
              contact page
            </Link>{" "}
            before you pay — we would rather answer the question than take money for something that was not needed.
          </p>
        </section>
      </article>
    </div>
  );
}
