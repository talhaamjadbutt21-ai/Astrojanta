import { APICallError, type LanguageModel } from "ai";

export function capacityError(): APICallError {
  return new APICallError({
    message: "This model is currently experiencing high demand. Spikes in demand are usually temporary.",
    url: "https://generativelanguage.googleapis.com",
    requestBodyValues: {},
    statusCode: 503,
  });
}

export interface ScriptedModel {
  model: LanguageModel;
  calls: () => number;
}

/**
 * Minimal language model for tests. `script` holds one entry per expected call: an Error to throw
 * before the stream opens, or the text to stream.
 */
export function scriptedModel(script: (Error | string)[]): ScriptedModel {
  let calls = 0;
  const model = {
    specificationVersion: "v4" as const,
    provider: "test",
    modelId: "scripted",
    supportedUrls: {},
    async doStream() {
      const step = script[calls++];
      if (step === undefined) throw new Error("scripted model called more times than expected");
      if (step instanceof Error) throw step;
      return {
        stream: new ReadableStream({
          start(controller) {
            controller.enqueue({ type: "stream-start", warnings: [] });
            controller.enqueue({ type: "text-start", id: "1" });
            controller.enqueue({ type: "text-delta", id: "1", delta: step });
            controller.enqueue({ type: "text-end", id: "1" });
            controller.enqueue({
              type: "finish",
              finishReason: "stop",
              usage: { inputTokens: 1, outputTokens: 1, totalTokens: 2 },
            });
            controller.close();
          },
        }),
      };
    },
  };
  return { model: model as unknown as LanguageModel, calls: () => calls };
}
