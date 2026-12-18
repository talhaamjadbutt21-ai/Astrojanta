/**
 * Worked examples rendered on the home page, the tool pages and the top guides.
 *
 * Nothing here is written by hand: the sample birth details below are fed to the same
 * `@astrojanta/astro` engine that serves /kundli and /matching, and whatever it returns is
 * what the page shows. If the engine changes, these examples change with it, so a reader
 * is always looking at this site's real output rather than a picture of it.
 *
 * The births are illustrative inputs, not real people. `REFERENCE_INSTANT` pins the moment
 * used to pick the running dasha so the static pages render the same bytes on every build.
 */
import { computeChart, matchKundlis } from "@astrojanta/astro";
import type { BirthDetails, Chart, GunaMilan } from "@astrojanta/shared";

/** Fixed "now" for the running-dasha line, so the prerendered example never drifts between builds. */
export const REFERENCE_INSTANT = new Date("2027-01-01T00:00:00Z");

const DELHI = { name: "New Delhi, India", latitude: 28.6139, longitude: 77.209, timezone: "Asia/Kolkata" };
const JAIPUR = { name: "Jaipur, India", latitude: 26.9124, longitude: 75.7873, timezone: "Asia/Kolkata" };

/** The sample chart used everywhere a single Kundli is shown. */
export const SAMPLE_BIRTH: BirthDetails = {
  name: "Aarav",
  date: "1995-08-14",
  time: "07:45",
  timeUnknown: false,
  place: DELHI,
};

/** Partner whose match with `SAMPLE_BIRTH` clears every dosha check. */
export const SAMPLE_PARTNER_CLEAR: BirthDetails = {
  name: "Isha",
  date: "1997-01-19",
  time: "19:20",
  timeUnknown: false,
  place: JAIPUR,
};

/** Partner whose match with `SAMPLE_BIRTH` lands in the low band, with Nadi and Bhakoot at zero. */
export const SAMPLE_PARTNER_LOW: BirthDetails = {
  name: "Meera",
  date: "1997-03-22",
  time: "19:20",
  timeUnknown: false,
  place: JAIPUR,
};

/** Human-readable form of a sample birth, for the caption under each example. */
export function describeBirth(b: BirthDetails): string {
  const d = new Date(`${b.date}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return `${d}, ${b.time}, ${b.place.name}`;
}

let chartCache: Chart | undefined;
let clearCache: GunaMilan | undefined;
let lowCache: GunaMilan | undefined;

export function sampleChart(): Chart {
  chartCache ??= computeChart(SAMPLE_BIRTH, { now: REFERENCE_INSTANT });
  return chartCache;
}

export function sampleMatchClear(): GunaMilan {
  clearCache ??= matchKundlis(SAMPLE_BIRTH, SAMPLE_PARTNER_CLEAR);
  return clearCache;
}

export function sampleMatchLow(): GunaMilan {
  lowCache ??= matchKundlis(SAMPLE_BIRTH, SAMPLE_PARTNER_LOW);
  return lowCache;
}
