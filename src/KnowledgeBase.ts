import { readFileSync } from "node:fs";

export class KnowledgeBase {
  constructor(private readonly filePath: string) {}

  load(): string[] {
    const content = readFileSync(this.filePath, "utf8");

    return content
      .split(/\r?\n\s*\r?\n|\r?\n/)
      .map((chunk) => chunk.trim())
      .filter(Boolean);
  }
}
