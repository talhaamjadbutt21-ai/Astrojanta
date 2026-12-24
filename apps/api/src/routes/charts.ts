import { computeChart, computeTransits, InvalidTimezoneError } from "@astrojanta/astro";
import { birthDetailsSchema, chartFeatureSchema } from "@astrojanta/shared";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import type { AppContext } from "../app";
import { AppError } from "../lib/errors";
import { parse } from "../lib/validate";
import { consumeFeature } from "../services/usage";

/** Public chart computation. Each successful call spends one daily attempt for the requested tool. */
export async function chartRoutes(app: FastifyInstance, { db, env }: AppContext) {
  app.post("/api/charts", { config: { rateLimit: { max: 30, timeWindow: "1 minute" } } }, async (request, reply) => {
    const birth = parse(birthDetailsSchema, request.body);
    const { feature } = parse(z.object({ feature: chartFeatureSchema.default("kundli") }), request.query);
    try {
      const chart = computeChart(birth);
      const quota = await consumeFeature(db, env, request, reply, feature);
      const moonSignIndex = chart.planets.find((p) => p.name === "Moon")!.signIndex;
      return {
        chart,
        transits: computeTransits(moonSignIndex, new Date(), {
          includeSadeSatiPeriods: feature === "sade_sati",
        }),
        quota,
      };
    } catch (err) {
      if (err instanceof InvalidTimezoneError) {
        throw new AppError("VALIDATION", "Unknown time zone for birthplace", { "place.timezone": [err.message] });
      }
      throw err;
    }
  });
}
