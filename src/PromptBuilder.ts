export class PromptBuilder {
  build(context: string[], question: string): string {
    return [
      "Use the following context to answer the question.",
      "",
      "Context:",
      context.join("\n"),
      "",
      `Question: ${question}`,
      "",
      "Answer:"
    ].join("\n");
  }
}
