// One Perfect Dish — Rendang Daging Sapi (West Sumatra, serves 4).
// Writes one concrete Indonesian recipe to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Node 22, standard library only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `RENDANG DAGING SAPI — West Sumatra, serves 4

Slow-cooked until the beef turns almost black and the coconut gravy clings like dark spice paste — rich, smoky, faintly sweet, heat that builds slowly. The meat shreds with a fork.

BEEF & AROMATICS
500g beef chuck in 4cm cubes; 400ml thick coconut milk; 2 lemongrass stalks, bruised; 3 kaffir lime leaves; 1 turmeric leaf, torn; 2cm galangal, sliced.

SPICE PASTE — blend smooth
8 shallots; 4 garlic cloves; 5 dried red chillies, soaked; 3cm ginger; 3cm turmeric; 1 tsp coriander; ½ tsp cumin.

1. Fry the paste in 1 tbsp oil over medium heat for 5 minutes, until fragrant and darkened.
2. Add the beef and stir to coat, then pour in the coconut milk and all the aromatics.
3. Simmer on low 2½–3 hours, stirring every 15 minutes, until the sauce thickens and turns deep brown.
4. Stir in 1 tsp salt and 1 tsp palm sugar; keep cooking until the oil separates and the beef shreds with a fork.
Serve hot with steamed rice.`;

// The competition gate: entry.txt must be UTF-8 text of 1–1000 characters,
// not only white space.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`Recipe is ${chars} characters; gate requires 1–1000.`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("Recipe is only white space.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");

// Read-back verification: what landed on disk must be byte-identical to
// the recipe in memory, and still inside the 1–1000 character gate.
const written = readFileSync(outPath, "utf8");
if (written !== RECIPE) {
  throw new Error("Read-back mismatch: entry.txt differs from the recipe.");
}
const writtenChars = [...written].length;
if (writtenChars < 1 || writtenChars > 1000) {
  throw new Error(`Written entry is ${writtenChars} characters; gate requires 1–1000.`);
}
console.log(`Wrote ${chars} characters to ${outPath} (read-back verified)`);
