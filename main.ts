// Midnight toast: one slice, three pantry staples, zero skill, all comfort.
// Hot honey + chilli flakes on melting salted butter is the twist.
import { mkdirSync, writeFileSync } from "node:fs";

const steps = [
  "The 2 a.m. Hot-Honey Butter Toast:",
  "take one thick slice of white bread and toast it until the edges are golden and the middle stays soft.",
  "Slather on a generous knob of salted butter so it melts into every crumb,",
  "drizzle over a spoonful of honey, then scatter a pinch of chilli flakes —",
  "sweet, salty, buttery heat that tastes like the kitchen forgiving you for being up at midnight.",
];

const recipe = steps.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
