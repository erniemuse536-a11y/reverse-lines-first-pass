// Reverse the lines of each input file, byte for byte.
//
// Only the byte 0x0A (LF) ends a line. Every other byte -- CR, NUL,
// a leading UTF-8 BOM, trailing spaces or tabs, multi-byte sequences --
// is ordinary line content and is copied through untouched, because the
// file is never decoded into a string.
//
// Output is the input lines in reverse order, each terminated by one LF.
// An empty input produces an empty output file. Nothing is printed to
// stdout; results go only to the output directory.

const fs = require("node:fs");
const path = require("node:path");

const LF = 0x0a;

function reverseLines(input) {
  if (input.length === 0) {
    return Buffer.alloc(0);
  }

  // Record the start offset of every line. A line begins just after an
  // LF, except that an LF at the very end of the file does not begin a
  // new (empty) line: "a\n" is one line, while "a\n\n" is "a" plus an
  // empty line, and "a\nb" is "a" plus "b".
  const starts = [0];
  let scan = 0;
  for (;;) {
    const at = input.indexOf(LF, scan);
    if (at === -1) break;
    if (at + 1 < input.length) {
      starts.push(at + 1);
    }
    scan = at + 1;
  }

  // The output holds the same line bytes as the input plus one LF per
  // line. If the input already ends with LF its length already counts
  // those LFs; otherwise the final line gains its LF and the output is
  // one byte longer.
  const endsWithLf = input[input.length - 1] === LF;
  const output = Buffer.allocUnsafe(input.length + (endsWithLf ? 0 : 1));

  let written = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    let end;
    if (i + 1 < starts.length) {
      end = starts[i + 1] - 1; // exclude the LF that separated the lines
    } else {
      end = endsWithLf ? input.length - 1 : input.length;
    }
    if (end > start) {
      input.copy(output, written, start, end);
      written += end - start;
    }
    output[written] = LF;
    written += 1;
  }

  return output;
}

function main() {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  let names;
  try {
    names = fs.readdirSync(inputDir);
  } catch {
    return; // No input directory: nothing to do, exit quietly with 0.
  }

  const inputs = names.filter((name) => name.endsWith(".in")).sort();
  if (inputs.length === 0) {
    return;
  }

  fs.mkdirSync(outputDir, { recursive: true });

  for (const name of inputs) {
    const data = fs.readFileSync(path.join(inputDir, name));
    const result = reverseLines(data);
    const outPath = path.join(outputDir, name.slice(0, -3) + ".out");
    fs.writeFileSync(outPath, result, { mode: 0o644 });
    fs.chmodSync(outPath, 0o644);
  }
}

main();
