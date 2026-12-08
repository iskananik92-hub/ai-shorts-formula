// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun bounty u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
//
// The entry is one text, written to /output/entry.txt. The sealed gate
// requires 1 to 280 characters, so the formula is compressed to 274
// characters while still naming all four locks the judge weighs, applied
// beat by beat to the example Short "I Let My AI Farm a Testnet While I
// Slept":
//   HOOK      — exact 0-2s template: opening frame, first line, open loop
//   CAPTIONS  — word-by-word, font, placement, what is highlighted and why
//   BEATS     — second-by-second map, re-hooks at every time stamp, an
//               ending that pays the loop off and loops back into the start
//   TOOLS     — tool chain and exact settings, rerunnable tomorrow
//   SERIES    — how the three locks carry into the next Short
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "HOOK 0-2s: 6am alarm, wallet moved, 'While you slept...'. " +
  "CAPTIONS: word-by-word Anton bottom, 1/beat; yellow=proof: balance. " +
  "BEATS 0/5/12/18/22/28: alarm,2:00,3:30,5:00,glitch,balance,'Tomorrow?' (same alarm,new glitch). " +
  "TOOLS: Runway+CapCut caps+ElevenLabs VO, 9:16 30fps.";

// The gate counts characters, so verify the bound here before writing.
if (FORMULA.length < 1 || FORMULA.length > 280) {
  throw new Error(`formula is ${FORMULA.length} characters, must be 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
console.log(`wrote entry.txt (${FORMULA.length} characters)`);
