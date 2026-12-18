import { chartDivisions, formatDegree, type GunaMilan, signHindi } from "@astrojanta/shared";
import Link from "next/link";
import {
  describeBirth,
  SAMPLE_BIRTH,
  SAMPLE_PARTNER_CLEAR,
  SAMPLE_PARTNER_LOW,
  sampleChart,
  sampleMatchClear,
  sampleMatchLow,
} from "@/content/worked-examples";
import { cn } from "@/lib/cn";
import { NorthIndianChart } from "./north-indian-chart";

/**
 * Worked examples rendered straight from `@astrojanta/astro` at build time.
 *
 * Everything visible here — the chart squares, the degrees, the koota scores — is the
 * engine's own output for the sample births in content/worked-examples.ts. Nothing is
 * hand-written, so the figures cannot drift away from what the live tools produce.
 * They are inline SVG and text, so they cost no extra network requests.
 */

function Figure({
  caption,
  children,
  className,
}: {
  caption: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <figure className={cn("glass mt-8 rounded-3xl px-5 py-6 sm:px-6", className)}>
      {children}
      <figcaption className="mt-5 border-t border-white/8 pt-4 text-xs leading-relaxed text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

const SOURCE_NOTE = (
  <>
    Rendered on this page by Astrojanta&rsquo;s own calculation engine, the same one behind the{" "}
    <Link href="/kundli" className="underline underline-offset-2 hover:text-ink">
      free Kundli
    </Link>{" "}
    and{" "}
    <Link href="/matching" className="underline underline-offset-2 hover:text-ink">
      matching
    </Link>{" "}
    tools, and documented in our{" "}
    <Link href="/about-methodology" className="underline underline-offset-2 hover:text-ink">
      methodology
    </Link>
    . The birth details are an example, not a real person.
  </>
);

/** Real D1 chart, headline numbers and planet table for the sample birth. */
export function KundliExample({ heading = "Ek asli example: yeh kundli kaisi dikhti hai" }: { heading?: string }) {
  const chart = sampleChart();
  const { D1 } = chartDivisions(chart);
  const moon = chart.planets.find((p) => p.name === "Moon")!;
  const dasha = chart.dasha.current;
  const facts = [
    {
      label: "Lagna",
      value: chart.lagna ? chart.lagna.sign : "—",
      sub: chart.lagna ? signHindi(chart.lagna.sign) : "",
    },
    { label: "Rashi (Moon sign)", value: chart.moonSign, sub: signHindi(chart.moonSign) },
    { label: "Nakshatra", value: chart.birthNakshatra, sub: `Pada ${moon.pada}` },
    { label: "Chal rahi dasha", value: dasha ? `${dasha.maha}–${dasha.antar}` : "—", sub: "1 January 2027 ko" },
  ];
  const alt = `North Indian birth chart for the example birth: ${chart.lagna?.sign} Lagna with the Moon in ${chart.moonSign}, and all nine grahas placed in their whole-sign houses.`;

  return (
    <Figure
      caption={
        <>
          Example birth: {describeBirth(SAMPLE_BIRTH)}. {SOURCE_NOTE}
        </>
      }
    >
      <h3 className="font-display text-xl font-semibold tracking-tight">{heading}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Neeche ek poora chart hai jo isi site ke engine ne banaya hai — wahi output jo aapko apni details daalne par
        milega. Chart ke squares mein graha, aur table mein unki exact degree, nakshatra aur bhav diye gaye hain.
      </p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="mx-auto w-full max-w-[320px]">
          <NorthIndianChart title={alt} ascendantSignIndex={D1.ascendant} placements={D1.placements} />
          <p className="mt-2 text-center text-[11px] text-muted">
            Numbers are signs (1 = Aries). Asc = Lagna. &#8478; = retrograde.
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-3 self-start">
          {facts.map((f) => (
            <div key={f.label} className="rounded-2xl bg-white/[0.04] px-4 py-3">
              <dt className="text-[11px] uppercase tracking-wider text-muted">{f.label}</dt>
              <dd className="mt-0.5 font-display text-lg leading-tight">{f.value}</dd>
              {f.sub && <dd className="text-xs text-muted">{f.sub}</dd>}
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-5 overflow-x-auto rounded-2xl bg-white/[0.03]">
        <table className="w-full min-w-[480px] text-left text-sm">
          <caption className="px-4 pt-4 text-left text-sm text-muted">
            Grahon ki exact position — sidereal, Lahiri ayanamsa {chart.meta.ayanamsaValue.toFixed(3)}&deg;.
          </caption>
          <thead>
            <tr className="text-xs uppercase tracking-wider text-muted">
              <th scope="col" className="px-4 py-2.5 font-medium">
                Graha
              </th>
              <th scope="col" className="px-3 py-2.5 font-medium">
                Rashi
              </th>
              <th scope="col" className="px-3 py-2.5 font-medium">
                Degree
              </th>
              <th scope="col" className="px-3 py-2.5 font-medium">
                Nakshatra
              </th>
              <th scope="col" className="px-3 py-2.5 font-medium">
                Bhav
              </th>
            </tr>
          </thead>
          <tbody>
            {chart.planets.map((p) => (
              <tr key={p.name} className="border-t border-white/5">
                <th scope="row" className="px-4 py-2.5 text-left font-medium">
                  {p.name}
                  {p.retrograde && p.name !== "Rahu" && p.name !== "Ketu" ? (
                    <span className="ml-1 text-xs text-lilac-300">&#8478;</span>
                  ) : null}
                </th>
                <td className="px-3 py-2.5 text-muted">{p.sign}</td>
                <td className="px-3 py-2.5 tabular-nums text-muted">{formatDegree(p.degree)}</td>
                <td className="px-3 py-2.5 text-muted">{p.nakshatra}</td>
                <td className="px-3 py-2.5 tabular-nums text-muted">{p.house ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Figure>
  );
}

const VERDICT_HI: Record<GunaMilan["verdict"], string> = {
  excellent: "bahut achha",
  good: "achha",
  average: "theek-thaak",
  poor: "kam",
};

/** Original SVG bar graphic of one match's eight koota scores. */
function KootaBars({ match, label }: { match: GunaMilan; label: string }) {
  const rowH = 30;
  const top = 4;
  const height = top * 2 + match.kootas.length * rowH;
  const labelW = 104;
  const barW = 232;
  const width = labelW + barW + 46;
  const maxPoints = 8;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label={label}>
      <title>{label}</title>
      {match.kootas.map((k, i) => {
        const y = top + i * rowH;
        const full = (k.max / maxPoints) * barW;
        const got = (k.score / maxPoints) * barW;
        const zero = k.score === 0;
        return (
          <g key={k.key}>
            <text x="0" y={y + 15} fontSize="12" fill="#a7a3c9" dominantBaseline="central">
              {k.name}
            </text>
            <rect x={labelW} y={y + 5} width={full} height="20" rx="6" fill="#ffffff" fillOpacity="0.07" />
            {got > 0 && (
              <rect x={labelW} y={y + 5} width={got} height="20" rx="6" fill={zero ? "#fb7185" : "#f8cf72"} />
            )}
            <text
              x={labelW + full + 8}
              y={y + 15}
              fontSize="12"
              fontWeight="600"
              fill={zero ? "#fb7185" : "#fde3a7"}
              dominantBaseline="central"
            >
              {k.score}/{k.max}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Two real matches for the same sample boy: one that clears every check and one that does not. */
export function GunMilanExample({ heading = "Do asli matches, aamne-saamne" }: { heading?: string }) {
  const clear = sampleMatchClear();
  const low = sampleMatchLow();
  const cases = [
    {
      match: clear,
      partner: SAMPLE_PARTNER_CLEAR,
      note: "Nadi aur Bhakoot dono poore hain, isliye yeh score seedha aage badhta hai.",
    },
    {
      match: low,
      partner: SAMPLE_PARTNER_LOW,
      note: "Yahan Nadi aur Bhakoot dono zero hain — isi tarah ka result parivaaron ko sabse zyada ghabraata hai.",
    },
  ];

  return (
    <Figure
      caption={
        <>
          Example births — ladka: {describeBirth(SAMPLE_BIRTH)}; ladkiyan: {describeBirth(SAMPLE_PARTNER_CLEAR)} aur{" "}
          {describeBirth(SAMPLE_PARTNER_LOW)}. {SOURCE_NOTE}
        </>
      }
    >
      <h3 className="font-display text-xl font-semibold tracking-tight">{heading}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Ek hi ladke ki kundli, do alag kundliyon ke saath. Dono scorecards isi site ke engine se seedha nikle hain, aur
        dikhaate hain ki total ek jaisa nahi hota — asli kahani aath kooton ke andar hoti hai.
      </p>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {cases.map(({ match, partner, note }) => {
          const label = `Ashtakoot bar chart: ${match.kootas.map((k) => `${k.name} ${k.score} out of ${k.max}`).join(", ")}. Total ${match.total} out of 36.`;
          return (
            <div key={partner.date} className="rounded-2xl bg-white/[0.04] px-4 py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm text-muted">
                  {match.boy.name} ({match.boy.moonSign}) &times; {match.girl.name} ({match.girl.moonSign})
                </p>
                <p className="font-display text-2xl">
                  <span className={match.total >= 18 ? "text-gold-200" : "text-rose-300"}>{match.total}</span>
                  <span className="text-muted">/36</span>
                </p>
              </div>
              <p className="text-xs text-muted">
                Verdict: {VERDICT_HI[match.verdict]}
                {match.nadiDosha ? " · Nadi dosha" : ""}
                {match.bhakootDosha ? " · Bhakoot dosha" : ""}
              </p>
              <div className="mt-4">
                <KootaBars match={match} label={label} />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">{note}</p>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        Kam score ka matlab rishta khatam nahi hota. Kaunsa koot kitna wazan rakhta hai aur parihar kya hote hain, yeh{" "}
        <Link href="/blog/kitne-gun-milne-chahiye" className="underline underline-offset-4 hover:text-ink">
          kitne gun milne chahiye
        </Link>{" "}
        mein samjhaya gaya hai.
      </p>
    </Figure>
  );
}
