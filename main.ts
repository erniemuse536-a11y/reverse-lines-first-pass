import {
  chmodSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function reverseLines(content: string): string {
  if (content.length === 0) {
    return "";
  }

  const normalized = content.replace(/\r\n/g, "\n");
  const hasTrailingNewline = normalized.endsWith("\n");
  const body = hasTrailingNewline ? normalized.slice(0, -1) : normalized;
  const lines = body.split("\n");
  const reversed = lines.reverse().join("\n");

  return hasTrailingNewline ? reversed + "\n" : reversed;
}

let entries: string[] = [];
try {
  entries = readdirSync(inputDir);
} catch {
  entries = [];
}

const inputFiles = entries.filter((name) => name.endsWith(".in")).sort();

if (inputFiles.length > 0) {
  mkdirSync(outputDir, { recursive: true });
}

for (const name of inputFiles) {
  const id = name.slice(0, -3);
  const raw = readFileSync(join(inputDir, name), "utf8");
  const result = reverseLines(raw);
  const outputPath = join(outputDir, `${id}.out`);
  writeFileSync(outputPath, result, {
    encoding: "utf8",
    mode: 0o644,
  });
  chmodSync(outputPath, 0o644);

  if (name === inputFiles[0]) {
    process.stdout.write(result);
  }
}
