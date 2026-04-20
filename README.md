# rag-answer-service

A small, testable RAG-style answer service built in TypeScript.

The purpose of this project is to demonstrate how to structure a simple
LLM-backed service with clear separation of concerns and basic automated tests.

## What this demonstrates

- Retrieval from a local knowledge source
- Prompt construction from retrieved context
- Separation of concerns (retriever, LLM client, orchestration)
- Testable design using simple dependency injection
- Fallback handling when no relevant context is found

## Example

Question:
"Who is Timothy Listam?"

The system retrieves relevant context from a local knowledge file
and uses it to generate an answer.

## Project structure

```text
src/
  KnowledgeBase.ts
  SimpleRetriever.ts
  PromptBuilder.ts
  AnswerQuestion.ts
  index.ts

tests/
  AnswerQuestion.test.ts
  SimpleRetriever.test.ts
  PromptBuilder.test.ts

knowledge/
  personalinformation.txt
```

## Run it

```bash
npm install
npm test
npm run build
node dist/src/index.js
```

The demo uses a mock LLM client. It does not call real OpenAI APIs, use
embeddings, or connect to a vector database.
