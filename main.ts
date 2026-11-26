// The Most Honest Outage Line — u-mgwals-the-most-honest-outage-line-baaf9c81
// Writes one honest outage line (1-160 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 160;
const outage =
  "We're down. Not 'experiencing issues' — down. Someone tripped over the one cable we all agreed nobody would ever trip over.";

function guard(text: string): void {
  if (!text.trim()) throw new Error("outage line is blank");
  if (text.length > LIMIT) throw new Error(`outage line is ${text.length} chars, max ${LIMIT}`);
  if (text.includes("\n")) throw new Error("outage line must be one line");
  if (!/down|outage|offline|broken/i.test(text)) {
    throw new Error("outage line should plainly say something is down");
  }
}

guard(outage);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", outage, "utf8");
console.log(`wrote ${outage.length} chars to /output/entry.txt`);
