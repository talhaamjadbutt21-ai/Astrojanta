"use client";

import {
  ApiError,
  type BirthDetails,
  type Chart,
  formatDate,
  signHindi,
  type TransitSnapshot,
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

const PHASE_LABEL: Record<"rising" | "peak" | "setting", string> = {
  rising: "Rising (chadhti) — 12th from Moon",
  peak: "Peak (madhya) — on the Moon",
  setting: "Setting (utarti) — 2nd from Moon",
};

export function SadeSatiTool() {
  const [birth, setBirth] = useState<BirthDetails | null>(null);
  const qc = useQueryClient();
  const compute = useMutation({
    mutationFn: (b: BirthDetails) => api.charts.compute(b, "sade_sati"),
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
            <SadeSatiResult name={birth.name} chart={compute.data.chart} transits={compute.data.transits} />
          </motion.section>
        ) : (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto mt-10 max-w-xl">
            <Card className="p-6 sm:p-8">
              <BirthForm
                submitLabel="Check my Sade Sati"
                pending={compute.isPending}
                serverError={err && err.code !== "VALIDATION" && err.code !== "QUOTA_EXCEEDED" ? err.message : null}
                serverFields={err?.fields}
                onSubmit={(b) => {
                  setBirth(b);
                  compute.mutate(b);
                }}
              />
              <QuotaHint feature="sade_sati" error={err?.code === "QUOTA_EXCEEDED" ? err.message : null} />
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </ReducedMotion>
  );
}

function SadeSatiResult({
  name,
  chart,
  transits,
}: {
  name: string;
  chart: Chart;
  transits: TransitSnapshot;
}) {
  const saturn = transits.planets.find((p) => p.name === "Saturn");
  const { active, phase, periods } = transits.sadeSati;
  const relevant = periods.filter((p) => p.start || p.end);

  return (
    <Card>
      <p className="text-sm text-muted">{name}</p>
      <div className="mt-3 flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl">Sade Sati</h2>
        <Badge tone={active ? "warn" : "good"}>{active ? `${phase} phase` : "Not active"}</Badge>
      </div>
      <dl className="mt-6 grid gap-3 text-sm">
        <Row label="Chandra rashi (Moon)" value={`${chart.moonSign} · ${signHindi(chart.moonSign)}`} />
        <Row label="Saturn now" value={saturn ? `${saturn.sign}${saturn.retrograde ? " · vakri" : ""}` : "—"} />
        {active && phase ? <Row label="Phase" value={PHASE_LABEL[phase]} /> : null}
      </dl>
      {!active && (
        <p className="mt-4 text-sm text-muted">
          Saturn is not in the 12th, 1st or 2nd sign from your Moon right now, so Sade Sati is not running.
        </p>
      )}
      {relevant.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-ink">Saturn sign-transit periods</h3>
          <p className="mt-1 text-xs text-muted">
            Windows when Saturn occupies the 12th, 1st and 2nd signs from your Moon (Lahiri sidereal, from our
            ephemeris). Dates omitted when the engine cannot pin an ingress or egress inside the search span.
          </p>
          <ul className="mt-3 grid gap-3 text-sm">
            {relevant.map((p) => (
              <li key={`${p.phase}-${p.sign}-${p.start ?? "open"}-${p.end ?? "open"}`} className="rounded-md border border-border/60 px-3 py-2">
                <p className="font-medium">
                  {p.sign} · {signHindi(p.sign)}{" "}
                  <span className="font-normal text-muted">({p.phase})</span>
                </p>
                <p className="mt-0.5 text-muted">
                  {p.start ? formatDate(p.start) : "…"} – {p.end ? formatDate(p.end) : "…"}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="mt-6 text-xs text-muted">
        Sade Sati is counted from your natal Moon sign, not your Western sun sign or naam rashi. If the birth time is
        unknown, the Moon may have changed sign that day.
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
