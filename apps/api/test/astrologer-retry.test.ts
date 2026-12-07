import { computeChart, computeTransits } from "@astrojanta/astro";
import { APICallError, type LanguageModel } from "ai";
import { describe, expect, it } from "vitest";
import { AstrologerBusyError, type AstrologerInput, llmAstrologer } from "../src/ai/agent";
import { capacityError, scriptedModel } from "./helpers/scripted-model";

const chart = computeChart({
  name: "Asha",
  date: "1995-08-15",
  time: "07:45",
  timeUnknown: false,
  place: { name: "New Delhi, India", latitude: 28.6139, longitude: 77.209, timezone: "Asia/Kolkata" },
});

const input: AstrologerInput = {
  chart,
  transits: computeTransits(chart.planets.find((p) => p.name === "Moon")!.signIndex),
  personName: "Asha",
  language: "en",
  history: [{ role: "user", content: "What is my moon sign?" }],
};

async function collect(stream: AsyncIterable<string>): Promise<string> {
  let out = "";
  for await (const chunk of stream) out += chunk;
  return out;
}

/** Same number of attempts as production, without the waits between them. */
const astrologer = (model: LanguageModel) => llmAstrologer(model, [0, 0, 0, 0]);

describe("llmAstrologer retries a provider capacity error", () => {
  it("answers after the provider recovers", async () => {
    const { model, calls } = scriptedModel([capacityError(), capacityError(), "Your Moon is in Pisces."]);
    const answer = await collect(astrologer(model).stream(input));
    expect(answer).toBe("Your Moon is in Pisces.");
    expect(calls()).toBe(3);
  });

  it("gives up with AstrologerBusyError when every attempt is refused", async () => {
    const { model, calls } = scriptedModel(Array.from({ length: 5 }, capacityError));
    await expect(collect(astrologer(model).stream(input))).rejects.toBeInstanceOf(AstrologerBusyError);
    expect(calls()).toBe(5);
  });

  it("stops retrying when too little time is left for an attempt to finish", async () => {
    // Deadline 5s out: there is no point waiting and starting a stream that will be cut off.
    const { model, calls } = scriptedModel([capacityError(), "unreachable"]);
    const stream = astrologer(model).stream({ ...input, deadlineAt: Date.now() + 5_000 });
    await expect(collect(stream)).rejects.toBeInstanceOf(AstrologerBusyError);
    expect(calls()).toBe(1);
  });

  it("still retries when the deadline leaves room", async () => {
    const { model, calls } = scriptedModel([capacityError(), "Your Moon is in Pisces."]);
    const stream = astrologer(model).stream({ ...input, deadlineAt: Date.now() + 120_000 });
    expect(await collect(stream)).toBe("Your Moon is in Pisces.");
    expect(calls()).toBe(2);
  });

  it("does not retry an error that is not about capacity", async () => {
    const badKey = new APICallError({
      message: "API key not valid",
      url: "https://generativelanguage.googleapis.com",
      requestBodyValues: {},
      statusCode: 400,
      isRetryable: false,
    });
    const { model, calls } = scriptedModel([badKey, "unreachable"]);
    await expect(collect(astrologer(model).stream(input))).rejects.toThrow(/API key not valid/);
    expect(calls()).toBe(1);
  });
});
