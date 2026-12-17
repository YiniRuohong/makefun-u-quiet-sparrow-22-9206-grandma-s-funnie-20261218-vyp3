import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { SENTENCE } from "./sentence.ts";
import { wrote } from "./log.ts";

export const MAX_LENGTH = 199;

export function validateSentence(text: string): string {
  if (text.length < 1) {
    throw new Error("sentence is empty: it must hold at least 1 character");
  }
  if (text.length > MAX_LENGTH) {
    throw new Error(
      `sentence is ${text.length} characters: it must be at most ${MAX_LENGTH}`,
    );
  }
  if (text !== text.trimEnd()) {
    throw new Error("sentence has trailing whitespace: trim it before writing");
  }
  return text;
}

function writeEntry(outputPath: string, text: string): number {
  const valid = validateSentence(text);
  if (text.length < 1 || text.length > MAX_LENGTH || text !== text.trimEnd()) {
    throw new Error("assertion failed: entry must be 1-199 characters and untainted");
  }
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${valid}\n`, "utf8");
  return valid.length;
}

const isEntrypoint =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isEntrypoint) {
  const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const length = writeEntry(outputPath, SENTENCE);
  console.log(`wrote ${length} characters to ${outputPath}`);
}