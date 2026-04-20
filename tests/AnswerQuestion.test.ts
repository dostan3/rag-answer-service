import { describe, expect, it } from "vitest";

import {
  AnswerQuestion,
  type LLMClient,
  NO_RELEVANT_CONTEXT_RESPONSE
} from "../src/AnswerQuestion.js";
import { PromptBuilder } from "../src/PromptBuilder.js";

describe("AnswerQuestion", () => {
  it("returns an answer for a valid question with matching context", async () => {
    const retriever = {
      retrieve: () => ["Timothy Listam is a Sweden-based fullstack developer."]
    };
    const llmClient: LLMClient = {
      generate: async () => "Timothy Listam is a Sweden-based fullstack developer."
    };
    const service = new AnswerQuestion(retriever, new PromptBuilder(), llmClient);

    await expect(service.execute("Who is Timothy Listam?")).resolves.toBe(
      "Timothy Listam is a Sweden-based fullstack developer."
    );
  });

  it("returns a fallback when no relevant context is found", async () => {
    const service = new AnswerQuestion(
      { retrieve: () => [] },
      new PromptBuilder(),
      { generate: async () => "This should not be used." }
    );

    await expect(service.execute("What is the capital of France?")).resolves.toBe(
      NO_RELEVANT_CONTEXT_RESPONSE
    );
  });

  it("throws an error for an empty question", async () => {
    const service = new AnswerQuestion(
      { retrieve: () => [] },
      new PromptBuilder(),
      { generate: async () => "unused" }
    );

    await expect(service.execute("   ")).rejects.toThrow("Question must not be empty.");
  });
});
