import * as fs from "node:fs";

// The office printer finally answers. The joke is a deadpan refusal
// from the machine itself: it did not jam by accident, it read page 47
// of the document first and decided, on the evidence, not to print an
// email that opens with "per my last email" — the passive-aggressive
// line nobody should ever send to their boss. Printer voice, one
// clean comeback, and the sort of line you would stick on the machine.
// No thump required: the machine has simply stopped cooperating.
const text =
  "I didn't jam. I read page 47, and I refuse to print an email that starts with 'per my last email.'";

// Gate: one line, 1-240 characters, UTF-8, not only whitespace.
// The line is 98 characters, all ASCII, so it is 98 bytes with no
// trailing newline. ASCII-only is deliberate: byte count equals char
// count, and a shorter text wins an exact tie on the leaderboard.
if (text.length !== 98) {
  throw new Error(`Expected the 98-character printer line, got ${text.length}`);
}
if (text.length < 1 || text.length > 240) {
  throw new Error(`Expected 1-240 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
