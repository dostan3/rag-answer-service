import { describe, expect, it } from "vitest";

import { SimpleRetriever } from "../src/SimpleRetriever.js";

describe("SimpleRetriever", () => {
  it("returns relevant chunks with the best match first", () => {
    const retriever = new SimpleRetriever([
      "Timothy likes fishing.",
      "Timothy Listam builds AI systems and RAG pipelines.",
      "The sky is blue."
    ]);

    expect(retriever.retrieve("Who is Timothy and what AI work has he done?")).toEqual([
      "Timothy Listam builds AI systems and RAG pipelines.",
      "Timothy likes fishing."
    ]);
  });

  it("returns an empty array when nothing matches", () => {
    const retriever = new SimpleRetriever([
      "Timothy Listam is a fullstack developer."
    ]);

    expect(retriever.retrieve("capital france")).toEqual([]);
  });
});
