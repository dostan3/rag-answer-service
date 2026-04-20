import { join } from "node:path";

import { AnswerQuestion, type LLMClient } from "./AnswerQuestion.js";
import { KnowledgeBase } from "./KnowledgeBase.js";
import { PromptBuilder } from "./PromptBuilder.js";
import { SimpleRetriever } from "./SimpleRetriever.js";

const knowledgePath = join(process.cwd(), "knowledge", "personalinformation.txt");

const knowledgeBase = new KnowledgeBase(knowledgePath);
const chunks = knowledgeBase.load();
const retriever = new SimpleRetriever(chunks);
const promptBuilder = new PromptBuilder();

const mockLlmClient: LLMClient = {
  async generate(prompt: string): Promise<string> {
    if (prompt.includes("Timothy Listam")) {
      return "Timothy Listam is a Sweden-based fullstack and AI developer.";
    }

    return "The provided context does not contain enough information.";
  }
};

const answerQuestion = new AnswerQuestion(retriever, promptBuilder, mockLlmClient);
const answer = await answerQuestion.execute("Who is Timothy Listam?");

console.log(answer);
