import { PromptBuilder } from "./PromptBuilder.js";

export type Retriever = {
  retrieve(question: string): string[];
};

export type LLMClient = {
  generate(prompt: string): Promise<string>;
};

export const NO_RELEVANT_CONTEXT_RESPONSE =
  "I could not find enough relevant context to answer that question.";

export class AnswerQuestion {
  constructor(
    private readonly retriever: Retriever,
    private readonly promptBuilder: PromptBuilder,
    private readonly llmClient: LLMClient
  ) {}

  async execute(question: string): Promise<string> {
    if (question.trim() === "") {
      throw new Error("Question must not be empty.");
    }

    const context = this.retriever.retrieve(question);

    if (context.length === 0) {
      return NO_RELEVANT_CONTEXT_RESPONSE;
    }

    const prompt = this.promptBuilder.build(context, question);
    return this.llmClient.generate(prompt);
  }
}
