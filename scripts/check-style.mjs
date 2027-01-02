#!/usr/bin/env node
// Style check for blog and landing pages. Usage: node scripts/check-style.mjs <page.tsx> [more files]
// Reads the visible text (JSX tags and imports removed) and reports phrases that make writing
// sound generic or machine-written. FAIL lines must be fixed before publishing; WARN lines are
// worth a second look. Exit code 1 if any FAIL. The rules behind it are in scripts/WRITING.md.
import { readFileSync } from "node:fs";

const FAIL = [
  "delve", "delves", "delving", "tapestry", "testament to", "in today's", "in today’s", "fast-paced",
  "ever-evolving", "ever-changing", "seamless", "seamlessly", "unlock the power", "unlock the potential", "unlock the full", "unleash", "elevate your",
  "empower", "game-changer", "game changer", "cutting-edge", "state-of-the-art", "it's important to note",
  "it’s important to note", "it is important to note", "it's worth noting", "it’s worth noting",
  "it is worth noting", "in conclusion", "to sum up", "navigate the complexities", "embark",
  "paramount", "harness the", "ultimate guide", "look no further", "rest assured", "peace of mind",
  "at the end of the day", "myriad", "plethora", "bustling", "vibrant", "holistic", "synergy",
  "supercharge", "revolutionize", "revolutionise", "transformative", "meticulous", "commendable",
  "dive into", "deep dive", "let's dive", "let’s dive", "buckle up", "in this article, we",
  "in this blog post", "hope this helps", "happy coding", "without further ado", "a game of",
  "the world of", "when it comes to", "plays a crucial role", "plays a vital role", "a crucial role",
  "a vital role", "whether you're", "whether you’re", "whether you are",
];
const WARN = [
  "robust", "leverage", "landscape", "crucial", "vital", "streamline", "journey", "comprehensive",
  "furthermore", "moreover", "additionally", "in summary", "essentially", "ultimately", "simply put",
  "nuanced", "intricate", "foster", "utilize", "utilise", "facilitate", "optimal",
];

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const re = (w) => new RegExp(`(^|[^a-z])${esc(w)}(?=$|[^a-z])`, "gi");

let failed = false;
for (const file of process.argv.slice(2)) {
  const src = readFileSync(file, "utf8");
  const text = src
    .replace(/^import[\s\S]*?from\s+["'][^"']+["'];?$/gm, " ")
    .replace(/<pre[\s\S]*?<\/pre>/g, " ")
    .replace(/<\/(p|li|h[1-6]|H2|td|th|div|strong|summary)>|\/>/g, ". ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
  const lines = [];
  const notOnly = (text.match(/not only [^.]{1,80}? but also/gi) || []).length;
  if (notOnly) lines.push(`FAIL  "not only ... but also" x${notOnly}`);
  for (const w of FAIL) { const n = (text.match(re(w)) || []).length; if (n) lines.push(`FAIL  "${w}" x${n}`); }
  for (const w of WARN) { const n = (text.match(re(w)) || []).length; if (n) lines.push(`WARN  "${w}" x${n}`); }
  const dashes = (text.match(/—/g) || []).length;
  if (dashes > 2) lines.push(`WARN  em dash (—) x${dashes}: use a full stop, comma or colon instead`);
  const bangs = (text.match(/[a-z]!\s/gi) || []).length;
  if (bangs) lines.push(`WARN  exclamation mark x${bangs}`);
  const body = text.slice(Math.max(0, text.indexOf("export default")));
  const long = body.split(/(?<=[.?!])\s+/).filter((s) => s.split(" ").length > 35);
  if (long.length) lines.push(`WARN  ${long.length} sentence(s) over 35 words, e.g.: "${long[0].slice(0, 90)}..."`);
  if (lines.some((l) => l.startsWith("FAIL"))) failed = true;
  console.log(`${file}\n${lines.length ? lines.map((l) => "  " + l).join("\n") : "  OK"}`);
}
process.exit(failed ? 1 : 0);
