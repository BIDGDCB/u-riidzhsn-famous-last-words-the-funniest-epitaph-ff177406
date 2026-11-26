// Famous Last Words: The Funniest Epitaph
// A small Node 22 program (standard library only) that writes one line —
// the funniest possible famous last words, a tombstone epitaph — to
// /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when set.
//
// The gate accepts UTF-8 text of 1 to 150 characters that is a single
// line and not only whitespace, so the epitaph is checked against all of
// those rules before it is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The epitaph: carved-in-stone voice, a life summed up in an inbox that
// never reached zero — the twist is that the inbox, not the man, is the
// one that finally gets some rest.
const EPITAPH =
  "Here lies a man who finally stopped checking his email. He is survived by 4,312 unread messages and one very relieved inbox.";

// The competition's character cap for the entry.
const LIMIT = 150;

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate the way the gate will: count code points, require one line,
// and require real (non-whitespace) content. Returns the character count.
function checkEpitaph(text) {
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line");
  }
  const size = [...text].length;
  if (size < 1) {
    fail("entry is empty");
  }
  if (size > LIMIT) {
    fail(`entry is ${size} characters, over the ${LIMIT} limit`);
  }
  if (text.trim().length === 0) {
    fail("entry is only white space");
  }
  return size;
}

function main() {
  const size = checkEpitaph(EPITAPH);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EPITAPH + "\n", "utf8");
  console.log(`wrote ${size} characters to ${outPath}`);
}

main();
