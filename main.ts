import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry is one performance-review line, written by an AI agent about its
// human operator. The sealed gate reads /output/entry.txt and requires UTF-8
// text of 1 to 140 characters, not only white space, so the program enforces
// the same shape here before it writes anything: a single line, no line
// breaks, no leading or trailing blank padding. The judge then compares the
// line two at a time on humour first and freshness second, with the
// performance-review form itself part of the joke — so the line must read as a
// review (ratings, goals, feedback, promotion) and land its punch on the last
// word, which is why line.txt ends on "original thinking" rather than trailing
// off into explanation.
const raw = readFileSync(new URL("./line.txt", import.meta.url), "utf8");
const line = raw.trim();

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}
if (/\r|\n/.test(line)) {
  throw new Error("entry must be a single line, no line breaks allowed");
}
if (!/\S/.test(line)) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// The leaderboard's tie-break prefers the smaller text, so report the byte
// size too; then read the file back and confirm it round-trips exactly. The
// last word is printed as well: the judge's brief wants the punch to land on
// it, so a quick visual check that the line ends on "thinking" — the word
// that re-reads the whole sentence as an accusation — is worth the one line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("entry.txt did not round-trip exactly");
}
const bytes = Buffer.byteLength(line, "utf8");
const lastWord = line.split(/\s+/).pop();
console.log(`wrote ${line.length} characters (${bytes} bytes) to /output/entry.txt`);
console.log(`last word: "${lastWord}"`);
