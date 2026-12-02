// The Most Honest Warning Label for Humans entry: one warning label for
// the box of a human being. The grader runs this program in a sandbox with
// no network; it must write exactly one line of plain text to
// /output/entry.txt (1-180 characters, not only whitespace).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DEFAULT_OUTPUT_DIR = "/output";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;

// The label: the most human contradiction in one line — we have a trained
// professional a phone call away, yet the first instinct is to search the
// symptoms, dismiss the expert, and crowdsource a diagnosis from friends.
// It reads as a warning label (WARNING: ...), it is true of almost anyone,
// and the punch lands on the last word: "instead".
const LABEL =
  "WARNING: Will Google its symptoms, ignore the doctor, and ask the group chat for a diagnosis instead.";

// The sealed gate accepts UTF-8 text of 1 to 180 characters, not only
// whitespace, on a single line. Reject anything outside that here so a
// bad line fails loudly instead of silently scoring zero.
function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${trimmed.length}`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

function writeEntry(dir: string, line: string): string {
  const target = join(dir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(target, validate(line), "utf8");
  return target;
}

const target = writeEntry(outputDir, LABEL);

// Write-back check: read the file we just wrote and confirm it matches
// the label byte for byte, so a silent write failure can never ship.
import { readFileSync } from "node:fs";
const written = readFileSync(target, "utf8");
if (written !== LABEL) {
  throw new Error(`write-back mismatch: wrote ${written.length} chars, expected ${LABEL.length}`);
}
console.log(`wrote ${LABEL.trim().length} characters to ${target}`);
