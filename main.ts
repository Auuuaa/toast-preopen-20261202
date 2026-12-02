// Midnight toast, written for the 2 a.m. kitchen.
// One thick slice, golden edges, soft middle, salted butter,
// honey and a pinch of chilli. Simple, fast, worth staying up for.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const SENTENCES: readonly string[] = [
  "The 2 a.m. Hot-Honey Butter Toast:",
  "grab one thick slice of white bread and toast it till the edges turn golden while the centre stays soft.",
  "Spread on a generous knob of salted butter and let it sink into every crumb,",
  "pour over a spoonful of honey and finish with a pinch of chilli flakes —",
  "sweet, salty, buttery heat — the snack that makes staying up past midnight feel like the right call.",
];

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return resolve(dir ? dir : "/output");
}

function assemble(sentences: readonly string[]): string {
  let text = "";
  for (const sentence of sentences) {
    const cleaned = sentence.trim();
    text = text.length === 0 ? cleaned : `${text} ${cleaned}`;
  }
  return text;
}

function main(): void {
  const text = assemble(SENTENCES);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
  console.log(text);
}

main();
