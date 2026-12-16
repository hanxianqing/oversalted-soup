import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Save the Oversalted Soup: one rescue plan for a full pot of oversalted
// vegetable soup, guests arriving in twenty minutes. The plan is dilution,
// not the potato myth — swap a third of the pot for unsalted liquid, bulk
// it back up with potato and carrot, and rebalance with lemon and sugar.
// Written deterministically to /output/entry.txt.

const LINES = [
  "Save the pot in 18 minutes. The potato is a red herring — dilution does it.",
  "1. Ladle 1.5 liters of salty soup into a jug; save it for tomorrow.",
  "2. Pour in 1.5 liters of water or unsalted stock and stir.",
  "3. Add 2 peeled potatoes in chunks and 1 sliced carrot.",
  "4. Simmer 10 minutes, lift the potatoes out, mash half back in.",
  "5. Stir in 1 tablespoon of lemon juice and a pinch of sugar.",
  "6. Taste: more water if salty, more lemon if flat.",
  "Why it works: swapping a third of the pot for unsalted liquid cuts the salt in every spoonful; the potato and carrot add bulk, and lemon and sugar rebalance the flavor.",
];

const text = LINES.join("\n") + "\n";

// Gate self-check: 1 to 780 characters, at most 120 words.
const words = text.split(/\s+/).filter(Boolean).length;
if (text.length < 1 || text.length > 780) {
  throw new Error(`entry.txt is ${text.length} characters, outside 1-780`);
}
if (words > 120) {
  throw new Error(`entry.txt is ${words} words, over the 120-word cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
