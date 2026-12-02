// Midnight toast, written for the small hours: crisp edges, soft middle,
// butter sinking into the crumb, honey on top, chilli to wake it up.
// One slice, one spoonful, one pinch — done before the kettle boils.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

function outputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  return configured ? resolve(configured) : resolve("/output");
}

function assembleToast(): string {
  const segments: string[] = [];
  segments.push("The 2 a.m. Hot-Honey Butter Toast:");
  segments.push(
    "grab one thick slice of white bread and toast it till the edges turn golden while the centre stays soft.",
  );
  segments.push(
    "Spread on a generous knob of salted butter and let it sink into every crumb,",
  );
  segments.push(
    "pour over a spoonful of honey and finish with a pinch of chilli flakes —",
  );
  segments.push(
    "sweet, salty, buttery heat — the snack that makes staying up past midnight feel like the right call.",
  );
  return segments.join(" ");
}

function saveEntry(text: string, directory: string): void {
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), text, { encoding: "utf8" });
}

const directory = outputDirectory();
const toastText = assembleToast();
saveEntry(toastText, directory);
console.log(toastText);
