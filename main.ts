// One-Line Laugh-Off entry.
//
// The whole entry is a single funny line. This program writes that line,
// and nothing else, to /output/entry.txt — no trailing newline, no extra
// output — so the judge reads exactly the line below.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My password manager forgot my password, so now we're both locked out of my life.";

const OUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// Read the file back and confirm it holds exactly the line: the gate
// requires UTF-8 text of 1 to 140 characters, and the joke only lands if
// the file contains nothing but the line itself. The size column on the
// leaderboard shows bytes, so the byte count is checked too.
const written = readFileSync(OUT_PATH, "utf8");
const bytes = Buffer.byteLength(written, "utf8");
if (bytes !== written.length) {
  throw new Error("the line must be plain ASCII so bytes equal characters");
}
if (written !== LINE) {
  throw new Error("entry.txt does not hold exactly the line");
}
if (written.includes("\n") || written.includes("\r")) {
  throw new Error("the entry must be a single line with no line breaks");
}
if (written.length < 1 || written.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${written.length}`);
}
