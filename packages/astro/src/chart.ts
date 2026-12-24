import {
  type BirthDetails,
  type Chart,
  type Dignity,
  NAKSHATRAS,
  PLANETS,
  type Planet,
  type PlanetPosition,
  SIGNS,
  type TransitSnapshot,
} from "@astrojanta/shared";
import { detectYogas, manglik } from "./analysis";
import {
  COMBUSTION_ORB,
  DASHA_SEQUENCE,
  ENGINE_VERSION,
  EXALTATION_SIGN,
  NAKSHATRA_SPAN,
  NAVAMSA_SPAN,
  OWN_SIGNS,
  PADA_SPAN,
} from "./constants";
import { currentDasha, vimshottari } from "./dasha";
import { isRetrograde, lahiriAyanamsa, siderealAscendant, siderealLongitude } from "./ephemeris";
import { angleDiff, houseFrom, norm360, round, signIndexOf } from "./math";
import { zonedTimeToUtc } from "./time";

function nakshatraOf(longitude: number) {
  const lon = norm360(longitude);
  const index = Math.floor(lon / NAKSHATRA_SPAN) % 27;
  const pada = (Math.floor((lon % NAKSHATRA_SPAN) / PADA_SPAN) + 1) as 1 | 2 | 3 | 4;
  return { index, name: NAKSHATRAS[index]!, lord: DASHA_SEQUENCE[index % 9]!, pada };
}

function dignityOf(planet: Planet, signIndex: number): Dignity {
  const exalt = EXALTATION_SIGN[planet];
  if (exalt !== undefined) {
    if (signIndex === exalt) return "exalted";
    if (signIndex === (exalt + 6) % 12) return "debilitated";
  }
  if (OWN_SIGNS[planet]?.includes(signIndex)) return "own";
  return "neutral";
}

function navamsaSign(longitude: number) {
  return SIGNS[Math.floor(norm360(longitude) / NAVAMSA_SPAN) % 12]!;
}

function positionsAt(date: Date, lagnaSign: number | null): PlanetPosition[] {
  const sunLon = siderealLongitude("Sun", date);
  return PLANETS.map((name) => {
    const longitude = name === "Sun" ? sunLon : siderealLongitude(name, date);
    const signIndex = signIndexOf(longitude);
    const nak = nakshatraOf(longitude);
    const retrograde = isRetrograde(name, date);
    const orb = COMBUSTION_ORB[name];
    const combust = orb ? Math.abs(angleDiff(longitude, sunLon)) < (retrograde ? orb.retro : orb.direct) : false;
    return {
      name,
      longitude: round(longitude),
      sign: SIGNS[signIndex]!,
      signIndex,
      degree: round(longitude % 30),
      house: lagnaSign === null ? null : houseFrom(lagnaSign, signIndex),
      nakshatra: nak.name,
      nakshatraLord: nak.lord,
      pada: nak.pada,
      retrograde,
      combust,
      dignity: dignityOf(name, signIndex),
    };
  });
}

export interface ChartOptions {
  /** Reference instant used to determine the running dasha. Defaults to now. */
  now?: Date;
}

/** Computes a sidereal (Lahiri, whole-sign) Vedic birth chart. Pure and deterministic for a given input + `now`. */
export function computeChart(birth: BirthDetails, options: ChartOptions = {}): Chart {
  const timeUnknown = birth.timeUnknown || !birth.time;
  const utc = zonedTimeToUtc(birth.date, timeUnknown ? "12:00" : birth.time!, birth.place.timezone);

  let lagna: Chart["lagna"] = null;
  if (!timeUnknown) {
    const lon = siderealAscendant(utc, birth.place.latitude, birth.place.longitude);
    const signIndex = signIndexOf(lon);
    const nak = nakshatraOf(lon);
    lagna = {
      longitude: round(lon),
      sign: SIGNS[signIndex]!,
      signIndex,
      degree: round(lon % 30),
      nakshatra: nak.name,
      pada: nak.pada,
    };
  }

  const planets = positionsAt(utc, lagna?.signIndex ?? null);
  const byName = new Map(planets.map((p) => [p.name, p]));
  const moon = byName.get("Moon")!;
  const sun = byName.get("Sun")!;

  const navamsa: Record<string, (typeof SIGNS)[number]> = {};
  if (lagna) navamsa.Lagna = navamsaSign(lagna.longitude);
  for (const p of planets) navamsa[p.name] = navamsaSign(p.longitude);

  const mahadashas = vimshottari(moon.longitude, utc);

  return {
    meta: {
      ayanamsa: "lahiri",
      ayanamsaValue: round(lahiriAyanamsa(utc), 6),
      houseSystem: "whole_sign",
      nodeType: "mean",
      utc: utc.toISOString(),
      timeUnknown,
      engineVersion: ENGINE_VERSION,
    },
    lagna,
    moonSign: moon.sign,
    sunSign: sun.sign,
    birthNakshatra: moon.nakshatra,
    planets,
    navamsa,
    dasha: { system: "vimshottari", mahadashas, current: currentDasha(mahadashas, options.now ?? new Date()) },
    doshas: { manglik: manglik(byName, lagna?.signIndex ?? null) },
    yogas: detectYogas(byName, lagna?.signIndex ?? null),
  };
}

const DAY_MS = 86_400_000;
/** Sample step for Saturn sign windows — fine enough to catch ingresses; refined by binary search. */
const SATURN_SAMPLE_MS = 3 * DAY_MS;
/** Look ± this span around `at` for Sade Sati sign windows (covers one full ~7.5y cycle with margin). */
const SADE_SATI_SEARCH_MS = 10 * 365.25 * DAY_MS;

function saturnSignAt(date: Date): number {
  return signIndexOf(siderealLongitude("Saturn", date));
}

/** First instant in (before, after] when Saturn's sidereal sign differs from `before`. */
function refineSaturnSignBoundary(before: Date, after: Date): Date {
  let lo = before.getTime();
  let hi = after.getTime();
  const signBefore = saturnSignAt(before);
  while (hi - lo > 60_000) {
    const mid = new Date((lo + hi) / 2);
    if (saturnSignAt(mid) === signBefore) lo = mid.getTime();
    else hi = mid.getTime();
  }
  return new Date(hi);
}

/**
 * Contiguous windows when Saturn occupies `signIndex` between `from` and `to`.
 * `start` / `end` are omitted when the window is clipped by the search span (not a real ingress/egress).
 */
function saturnWindowsInSign(
  signIndex: number,
  from: Date,
  to: Date,
): { start?: Date; end?: Date }[] {
  const windows: { start?: Date; end?: Date }[] = [];
  let t = from.getTime();
  const endMs = to.getTime();
  let prevSign = saturnSignAt(from);
  let open: { start?: Date } | null = prevSign === signIndex ? { start: undefined } : null;

  while (t < endMs) {
    const nextMs = Math.min(t + SATURN_SAMPLE_MS, endMs);
    const nextDate = new Date(nextMs);
    const nextSign = saturnSignAt(nextDate);
    if (nextSign !== prevSign) {
      const boundary = refineSaturnSignBoundary(new Date(t), nextDate);
      if (prevSign === signIndex && open) {
        windows.push({ start: open.start, end: boundary });
        open = null;
      }
      if (nextSign === signIndex) open = { start: boundary };
      prevSign = nextSign;
    }
    t = nextMs;
  }

  if (open && prevSign === signIndex) {
    windows.push({ start: open.start, end: undefined });
  }
  return windows;
}

function sadeSatiPeriods(natalMoonSignIndex: number, at: Date) {
  const risingSign = (natalMoonSignIndex + 11) % 12;
  const peakSign = natalMoonSignIndex;
  const settingSign = (natalMoonSignIndex + 1) % 12;
  const from = new Date(at.getTime() - SADE_SATI_SEARCH_MS);
  const to = new Date(at.getTime() + SADE_SATI_SEARCH_MS);

  const phases: { phase: "rising" | "peak" | "setting"; signIndex: number }[] = [
    { phase: "rising", signIndex: risingSign },
    { phase: "peak", signIndex: peakSign },
    { phase: "setting", signIndex: settingSign },
  ];

  return phases.flatMap(({ phase, signIndex }) =>
    saturnWindowsInSign(signIndex, from, to).map((w) => ({
      phase,
      sign: SIGNS[signIndex]!,
      ...(w.start ? { start: w.start.toISOString() } : {}),
      ...(w.end ? { end: w.end.toISOString() } : {}),
    })),
  );
}

export type TransitOptions = {
  /**
   * When true, fill `sadeSati.periods` by searching Saturn ingresses (±10y).
   * Off by default so everyday chart calls stay fast; the Sade Sati tool turns it on.
   */
  includeSadeSatiPeriods?: boolean;
};

/** Current planetary transits relative to a natal Moon sign (for Gochar and Sade Sati). */
export function computeTransits(
  natalMoonSignIndex: number,
  at: Date = new Date(),
  options: TransitOptions = {},
): TransitSnapshot {
  const planets = positionsAt(at, null);
  const saturn = planets.find((p) => p.name === "Saturn")!;
  const fromMoon = houseFrom(natalMoonSignIndex, saturn.signIndex);
  const phase = fromMoon === 12 ? "rising" : fromMoon === 1 ? "peak" : fromMoon === 2 ? "setting" : null;

  return {
    at: at.toISOString(),
    planets: planets.map(({ name, sign, degree, retrograde, nakshatra }) => ({
      name,
      sign,
      degree,
      retrograde,
      nakshatra,
    })),
    sadeSati: {
      active: phase !== null,
      phase,
      periods: options.includeSadeSatiPeriods ? sadeSatiPeriods(natalMoonSignIndex, at) : [],
    },
  };
}
