import { describe, expect, it } from "vitest";

import { PromptBuilder } from "../src/PromptBuilder.js";

describe("PromptBuilder", () => {
  it("includes the context and question", () => {
    const prompt = new PromptBuilder().build(
      ["Timothy Listam is a Sweden-based developer."],
      "Who is Timothy Listam?"
    );

    expect(prompt).toContain("Timothy Listam is a Sweden-based developer.");
    expect(prompt).toContain("Question: Who is Timothy Listam?");
  });
});
