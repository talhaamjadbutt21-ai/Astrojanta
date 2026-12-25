"use client";

import {
  ApiError,
  type BirthDetails,
  type Chart,
  formatDate,
  PLANET_HI,
  signHindi,
  yearOf,
} from "@astrojanta/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BirthForm } from "@/components/birth-form";
import { QuotaHint } from "@/components/quota-hint";
import { ReducedMotion } from "@/components/reduced-motion";
import { ButtonLink } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";
import { api } from "@/lib/api";
import { cn } from "@/lib/cn";

/** Mean tropical year in ms — same constant the Vimshottari engine uses. */
const DASHA_YEAR_MS = 365.2425 * 86_400_000;
const MEAN_MONTH_MS = DASHA_YEAR_MS / 12;

function formatBalance(ms: number): string | null {
  if (!(ms > 0) || !Number.isFinite(ms)) return null;
  const years = Math.floor(ms / DASHA_YEAR_MS);
  const afterYears = ms - years * DASHA_YEAR_MS;
  const months = Math.floor(afterYears / MEAN_MONTH_MS);
  const days = Math.floor((afterYears - months * MEAN_MONTH_MS) / 86_400_000);
  const parts: string[] = [];
  if (years > 0) parts.push(`${years}y`);
  if (months > 0) parts.push(`${months}m`);
  if (days > 0 || parts.length === 0) parts.push(`${days}d`);
  return parts.join(" ");
}

function planetLabel(name: string): string {
  const hi = PLANET_HI[name];
  return hi ? `${name} · ${hi}` : name;
}

export function MahadashaTool() {
  const [birth, setBirth] = useState<BirthDetails | null>(null);
  const qc = useQueryClient();
  const compute = useMutation({
    mutationFn: (b: BirthDetails) => api.charts.compute(b, "mahadasha"),
    onSettled: () => void qc.invalidateQueries({ queryKey: ["usage"] }),
  });
  const err = compute.error instanceof ApiError ? compute.error : null;

  return (
    <ReducedMotion>
      <AnimatePresence mode="wait" initial={false}>
        {compute.data && birth ? (
          <motion.section
            key="result"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-10 max-w-xl"
          >
            <button
              type="button"
              onClick={() => compute.reset()}
              className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"
            >
              <ArrowLeft className="size-4" /> New calculation
            </button>
            <MahadashaResult name={birth.name} chart={compute.data.chart} />
          </motion.section>
        ) : (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto mt-10 max-w-xl">
            <Card className="p-6 sm:p-8">
              <BirthForm
                submitLabel="Find my Mahadasha"
                pending={compute.isPending}
                serverError={err && err.code !== "VALIDATION" && err.code !== "QUOTA_EXCEEDED" ? err.message : null}
                serverFields={err?.fields}
                onSubmit={(b) => {
                  setBirth(b);
                  compute.mutate(b);
                }}
              />
              <QuotaHint feature="mahadasha" error={err?.code === "QUOTA_EXCEEDED" ? err.message : null} />
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </ReducedMotion>
  );
}

function MahadashaResult({ name, chart }: { name: string; chart: Chart }) {
  const moon = chart.planets.find((p) => p.name === "Moon");
  const birthUtc = chart.meta.utc;
  const first = chart.dasha.mahadashas[0];
  const birthMs = new Date(birthUtc).getTime();
  const balanceMs =
    first && Number.isFinite(birthMs) ? new Date(first.end).getTime() - birthMs : Number.NaN;
  const balance = formatBalance(balanceMs);
  const current = chart.dasha.current;
  const currentMaha = current
    ? chart.dasha.mahadashas.find((m) => m.lord === current.maha && m.end === current.mahaEnds)
    : undefined;

  return (
    <Card>
      <p className="text-sm text-muted">{name}</p>
      <h2 className="mt-1 font-display text-2xl">Vimshottari Mahadasha</h2>
      <p className="text-muted">From natal Moon nakshatra · Lahiri</p>

      <dl className="mt-6 grid gap-3 text-sm">
        {moon ? (
          <Row
            label="Janma nakshatra"
            value={`${moon.nakshatra} · pada ${moon.pada}${moon.nakshatraLord ? ` · lord ${moon.nakshatraLord}` : ""}`}
          />
        ) : null}
        <Row label="Chandra rashi" value={`${chart.moonSign} · ${signHindi(chart.moonSign)}`} />
        {first && balance ? (
          <Row
            label="Dasha balance at birth"
            value={`${planetLabel(first.lord)} · ${balance} left (until ${formatDate(first.end)})`}
          />
        ) : null}
        {current ? (
          <Row
            label="Running now"
            value={`${planetLabel(current.maha)} – ${planetLabel(current.antar)}`}
          />
        ) : null}
        {current?.antarEnds ? (
          <Row label="Current antardasha ends" value={formatDate(current.antarEnds)} />
        ) : null}
        {current?.mahaEnds ? <Row label="Current mahadasha ends" value={formatDate(current.mahaEnds)} /> : null}
      </dl>

      {chart.dasha.mahadashas.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-ink">Mahadasha sequence</h3>
          <p className="mt-1 text-xs text-muted">
            One 120-year Vimshottari cycle from your birth dasha. The first period may start before birth — that gap is
            the used portion; the balance above is what remained at birth.
          </p>
          <ol className="mt-3 grid gap-2">
            {chart.dasha.mahadashas.map((m) => {
              const active = currentMaha === m;
              return (
                <li
                  key={`${m.lord}-${m.start}`}
                  className={cn(
                    "flex items-center justify-between rounded-md border px-3 py-2 text-sm",
                    active ? "border-gold-400/30 bg-gold-400/10" : "border-border/60",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span className={active ? "font-medium text-gold-200" : ""}>{planetLabel(m.lord)}</span>
                    {active ? <Badge tone="gold">Now</Badge> : null}
                  </span>
                  <span className="tabular-nums text-muted">
                    {yearOf(m.start)} – {yearOf(m.end)}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {currentMaha && currentMaha.antardashas.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-ink">Antardashas in {currentMaha.lord} Mahadasha</h3>
          <ul className="mt-3 grid gap-2 text-sm">
            {currentMaha.antardashas.map((a) => {
              const active = current?.antar === a.lord && current.antarEnds === a.end;
              return (
                <li
                  key={`${a.lord}-${a.start}`}
                  className={cn(
                    "flex items-center justify-between rounded-md border px-3 py-2",
                    active ? "border-gold-400/30 bg-gold-400/10" : "border-border/60",
                  )}
                >
                  <span className={active ? "font-medium text-gold-200" : ""}>
                    {planetLabel(a.lord)}
                    {active ? " · now" : ""}
                  </span>
                  <span className="tabular-nums text-muted">
                    {formatDate(a.start)} – {formatDate(a.end)}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <p className="mt-6 text-xs text-muted">
        Vimshottari starts from the Moon&apos;s nakshatra at birth. If the birth time is unknown, the Moon may have
        changed nakshatra that day and the balance shifts. Dates use the same Lahiri engine as the free Kundli — we do
        not invent periods the engine cannot produce.
      </p>
      <ButtonLink href="/register" className="mt-6 w-full">
        Ask the AI astrologer
      </ButtonLink>
    </Card>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  );
}
