type ScoredChunk = {
  chunk: string;
  score: number;
};

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "is",
  "of",
  "the",
  "to",
  "what",
  "who"
]);

export class SimpleRetriever {
  constructor(
    private readonly chunks: string[],
    private readonly maxResults = 3
  ) {}

  retrieve(question: string): string[] {
    const queryKeywords = getKeywords(question);

    return this.chunks
      .map<ScoredChunk>((chunk) => ({
        chunk,
        score: countMatches(getKeywords(chunk), queryKeywords)
      }))
      .filter((result) => result.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, this.maxResults)
      .map((result) => result.chunk);
  }
}

function countMatches(chunkKeywords: Set<string>, queryKeywords: Set<string>): number {
  let matches = 0;

  for (const keyword of queryKeywords) {
    if (chunkKeywords.has(keyword)) {
      matches += 1;
    }
  }

  return matches;
}

function getKeywords(text: string): Set<string> {
  const words = text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  return new Set(words.filter((word) => !STOP_WORDS.has(word)));
}
