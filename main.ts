// Baccarat Rouge 540: Write the Home Recipe — entry program.
//
// Writes an original inspired-by recipe to /output/entry.txt. The
// public architecture is a saffron-jasmine opening over an
// amberwood and ambergris heart, settling into fir balsam, cedar,
// sugar cane, ambroxan and oakmoss. Everything is measured in
// millilitres with a small syringe so a home blender can repeat
// the blend, and the safety notes ride along because ethanol and
// oakmoss both deserve respect.
// Patience is the cheapest ingredient in the whole bottle.

import { mkdir as ensureDir, writeFile as saveText } from "node:fs/promises";
import { dirname as parentDir } from "node:path";

interface RecipeSpec {
  heading: string;
  materials: string;
  method: string;
  wearing: string;
  destination: string;
  minChars: number;
  maxChars: number;
}

const spec: RecipeSpec = {
  heading:
    "Baccarat Rouge 540-inspired DIY (original, one 30 ml bottle)",
  materials:
    "Concentrate (10 ml), syringe-measured into glass, base first, top last: ambroxan 10% in DPG 3.6 ml; amberwood accord (norlimbanol 10%) 1.4 ml; fir balsam absolute 0.5 ml; cedarwood oil 0.6 ml; ethyl maltol 10% (sugar cane) 0.8 ml; oakmoss absolute 5% 0.4 ml; jasmine absolute 0.9 ml; safraleine 10% (saffron) 1.8 ml. Prediluted materials from a perfumery supplier keep measures honest.",
  method:
    "Swirl, cap, macerate 2 weeks dark, shaking daily the first week. Dilute 6 ml concentrate into 24 ml perfumer's alcohol (96% ethanol): 30 ml at 20% parfum strength. Rest 4 more weeks, chill 24 hours, coffee-filter if cloudy, fill an amber spray bottle. Settled when the saffron stops shouting and the amber hums beneath.",
  wearing:
    "Wear 2 sprays, chest and wrist; patch-test inner elbow 24 hours first. Ethanol is flammable: mix away from flames, ventilate. Oakmoss can sensitise; keep to the measure, stop if skin complains. Store cool, dark, away from children.",
  destination: "/output/entry.txt",
  minChars: 1,
  maxChars: 1000,
};

function compose(recipe: RecipeSpec): string {
  return [recipe.heading, recipe.materials, recipe.method, recipe.wearing].join("\n");
}

function validate(text: string, floor: number, ceiling: number): string[] {
  const problems: string[] = [];
  if (text.trim().length === 0) {
    problems.push("entry is blank");
  }
  if (text.length < floor) {
    problems.push(`entry is ${text.length} characters, under the ${floor} minimum`);
  }
  if (text.length > ceiling) {
    problems.push(`entry is ${text.length} characters, over the ${ceiling} maximum`);
  }
  return problems;
}

async function publish(text: string, destination: string): Promise<void> {
  await ensureDir(parentDir(destination), { recursive: true });
  await saveText(destination, text, "utf8");
}

async function main(): Promise<void> {
  const text = compose(spec);
  const problems = validate(text, spec.minChars, spec.maxChars);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`refusing to bottle: ${problem}`);
    }
    process.exitCode = 1;
    return;
  }
  await publish(text, spec.destination);
  console.log(`wrote ${text.length} characters to ${spec.destination}`);
}

main();
