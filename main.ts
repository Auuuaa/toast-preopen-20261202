// A 2 a.m. toast that tastes like the kitchen forgiving you for being awake.
// Thick bread, salted butter melting in, hot honey, a pinch of chilli.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function buildRecipe(): string {
  const title = "The 2 a.m. Hot-Honey Butter Toast:";
  const bread =
    "grab one thick slice of white bread and toast it till the edges turn golden while the centre stays soft.";
  const butter =
    "Spread on a generous knob of salted butter and let it sink into every crumb,";
  const finish =
    "pour over a spoonful of honey and finish with a pinch of chilli flakes —";
  const payoff =
    "sweet, salty, buttery heat — the snack that makes staying up past midnight feel like the right call.";
  return [title, bread, butter, finish, payoff].join(" ");
}

const recipe = buildRecipe();

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(recipe);
