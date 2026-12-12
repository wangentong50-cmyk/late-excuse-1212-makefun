import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse works by treating the snooze button as a long-term partner
// whose slow courtship finally paid off at the worst possible moment.
const courtship = "my snooze button and I are in a committed relationship";
const payoff = "this morning it finally said yes";
const entry = `Sorry I'm late — ${courtship}, and ${payoff}.`;

// Structural check: it must open as an apology and land on the proposal
// payoff, with no generic traffic-style template words.
if (!entry.startsWith("Sorry I'm late")) throw new Error("gate: must apologise first");
if (!entry.endsWith("finally said yes.")) throw new Error("gate: payoff missing");
if (/\b(traffic|alarm clock|bus|train)\b/i.test(entry)) throw new Error("gate: generic excuse");

// Gate: exactly one line, at most 120 characters.
if (entry.length < 1 || entry.length > 120 || entry.includes("\n")) {
  throw new Error(`gate: ${entry.length} chars outside 1-120 or multiline`);
}
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
