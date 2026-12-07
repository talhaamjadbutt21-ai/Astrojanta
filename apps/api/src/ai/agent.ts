import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";
import type { Chart, ChatLanguage, TransitSnapshot } from "@astrojanta/shared";
import { APICallError, isStepCount, type LanguageModel, RetryError, streamText } from "ai";
import { type Env, googleApiKey } from "../env";
import { buildInstructions } from "./prompt";
import { chartTools } from "./tools";

export interface AstrologerInput {
  chart: Chart;
  transits: TransitSnapshot;
  personName: string;
  language: ChatLanguage;
  history: { role: "user" | "assistant"; content: string }[];
  abortSignal?: AbortSignal;
  /** Epoch ms when `abortSignal` will fire. Retries stop in time for one last attempt to finish. */
  deadlineAt?: number;
}

export interface Astrologer {
  readonly mode: "llm" | "offline";
  stream(input: AstrologerInput): AsyncIterable<string>;
}

/** The model provider is out of capacity. Thrown only when no token has been streamed yet. */
export class AstrologerBusyError extends Error {
  constructor(cause?: unknown) {
    super("The astrologer is busy right now");
    this.name = "AstrologerBusyError";
    this.cause = cause;
  }
}

function lastProviderError(err: unknown): APICallError | null {
  if (RetryError.isInstance(err)) return lastProviderError(err.lastError);
  return APICallError.isInstance(err) ? err : null;
}

/** 408/409/429/5xx from the provider: the same request may well succeed a moment later. */
function isRetryableProviderError(err: unknown): boolean {
  return lastProviderError(err)?.isRetryable === true;
}

/** The provider is out of capacity rather than broken — the free Gemini/Gemma tiers do this in bursts. */
function isCapacityError(err: unknown): boolean {
  const api = lastProviderError(err);
  if (!api) return false;
  if (api.statusCode === 429 || api.statusCode === 503) return true;
  return /high demand|overloaded|unavailable|try again later/i.test(api.message);
}

/**
 * Waits before each retry of the whole stream. The AI SDK's own retries are disabled in favour of this
 * schedule: its three attempts all land within about eight seconds, which was not enough to outlast the
 * capacity spikes seen in production.
 */
const RETRY_DELAYS_MS = [500, 2_000, 5_000, 10_000];

/**
 * Time a retry must leave on the clock before it is worth starting. Answers normally stream in 8-12s,
 * but Gemma has taken as long as 55s to send a first token, so retrying into a smaller window than this
 * would trade a plain "overloaded" message for a request that runs until it is cut off.
 */
const MIN_ATTEMPT_BUDGET_MS = 30_000;

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    function onAbort() {
      clearTimeout(timer);
      reject(signal?.reason);
    }
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

function openRouterModelId(model: string): string {
  return model.includes("/") ? model : `google/${model}`;
}

function languageModel(env: Env) {
  const googleKey = googleApiKey(env);
  if (googleKey?.startsWith("sk-or-")) {
    return createOpenAI({
      apiKey: googleKey,
      baseURL: "https://openrouter.ai/api/v1",
      headers: { "HTTP-Referer": "http://localhost:3000", "X-Title": "Astrojanta" },
    })(openRouterModelId(env.AI_MODEL));
  }
  if (googleKey) return createGoogleGenerativeAI({ apiKey: googleKey })(env.AI_MODEL);
  if (env.OPENAI_API_KEY?.startsWith("sk-or-")) {
    return createOpenAI({
      apiKey: env.OPENAI_API_KEY,
      baseURL: "https://openrouter.ai/api/v1",
      headers: { "HTTP-Referer": "http://localhost:3000", "X-Title": "Astrojanta" },
    })(openRouterModelId(env.AI_MODEL));
  }
  if (env.OPENAI_API_KEY) return createOpenAI({ apiKey: env.OPENAI_API_KEY })(env.AI_MODEL);
  return null;
}

export function createAstrologer(env: Env): Astrologer {
  const model = languageModel(env);
  return model ? llmAstrologer(model) : offlineAstrologer;
}

/**
 * Wraps one language model with the chart tools and the retry loop.
 * Exported for tests, which pass `retryDelaysMs` to skip the waits.
 */
export function llmAstrologer(model: LanguageModel, retryDelaysMs = RETRY_DELAYS_MS): Astrologer {
  return {
    mode: "llm",
    async *stream(input) {
      for (let attempt = 0; ; attempt++) {
        let yielded = false;
        try {
          const result = streamText({
            model,
            instructions: buildInstructions({ ...input, today: new Date() }),
            messages: input.history,
            tools: chartTools(input.chart, input.transits),
            // Keep tool loops short so the first visible token arrives before proxies time out.
            stopWhen: isStepCount(3),
            // Gemma spends many tokens on internal reasoning; budget enough for a full answer after tools.
            maxOutputTokens: 4096,
            // Retries are owned by the loop below, which waits long enough to outlast a capacity spike.
            maxRetries: 0,
            abortSignal: input.abortSignal,
            providerOptions: {
              google: {
                // Only one of thinkingBudget / thinkingLevel is allowed.
                thinkingConfig: { thinkingLevel: "minimal" },
              },
            },
          });
          // textStream can end empty on provider errors; drain fullStream so failures throw.
          for await (const part of result.fullStream) {
            if (part.type === "text-delta") {
              yielded = true;
              yield part.text;
            } else if (part.type === "error") {
              throw part.error;
            }
          }
          return;
        } catch (err) {
          // Retrying after partial text would repeat or contradict what the reader already sees.
          if (yielded || input.abortSignal?.aborted || !isRetryableProviderError(err)) throw err;
          const delay = retryDelaysMs[attempt];
          const giveUp =
            delay === undefined ||
            (input.deadlineAt !== undefined && Date.now() + delay + MIN_ATTEMPT_BUDGET_MS > input.deadlineAt);
          if (giveUp) throw isCapacityError(err) ? new AstrologerBusyError(err) : err;
          await sleep(delay, input.abortSignal);
        }
      }
    },
  };
}

/** Deterministic, chart-grounded fallback used when no LLM key is configured (local dev, outages). */
export const offlineAstrologer: Astrologer = {
  mode: "offline",
  async *stream({ chart, transits }) {
    const d = chart.dasha.current;
    const lines = [
      "_The AI model isn't configured yet, so here is a quick summary straight from your chart._",
      "",
      chart.lagna ? `• **Lagna (Ascendant):** ${chart.lagna.sign}` : "• **Lagna:** needs an exact birth time",
      `• **Moon sign (Rashi):** ${chart.moonSign} · **Nakshatra:** ${chart.birthNakshatra}`,
      `• **Sun sign:** ${chart.sunSign}`,
      d ? `• **Current dasha:** ${d.maha} Mahadasha / ${d.antar} Antardasha (until ${d.antarEnds.slice(0, 10)})` : null,
      `• **Sade Sati:** ${transits.sadeSati.active ? `active — ${transits.sadeSati.phase} phase` : "not active"}`,
      chart.yogas.length ? `• **Yogas:** ${chart.yogas.map((y) => y.name).join(", ")}` : null,
      "",
      "Add a `GEMINI_API_KEY` (Google AI Studio) to the API's `.env` to enable full conversational answers.",
    ].filter((l): l is string => l !== null);

    for (const line of lines) {
      yield `${line}\n`;
      await new Promise((r) => setTimeout(r, 15));
    }
  },
};
