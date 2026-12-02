import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const lines: string[] = [
  "One Pound, One Perfect Banana Cake",
  "",
  "Flour 1 lb (454 g); butter 1 lb (454 g), soft; sugar 1 lb (454 g); eggs 1 lb (454 g, 8-9 large); very ripe bananas 1 lb (454 g, 3-4 peeled); 1 tsp baking soda; 1 tsp vanilla; 1/2 tsp salt.",
  "",
  "Heat oven to 175 C (350 F); butter and flour a 23x13 cm loaf pan.",
  "Beat butter and sugar until pale and fluffy, about 4 minutes.",
  "Beat in eggs one at a time, then vanilla.",
  "Mash bananas well, then stir in.",
  "Fold in flour, baking soda and salt until just combined.",
  "Bake 55-65 min until a skewer comes out clean.",
  "Cool in the pan 15 minutes, then on a rack.",
  "",
  "Golden crust, tender buttery crumb, warm banana-vanilla aroma, deep honeyed flavour.",
  "",
  "Variation: fold in 100 g dark chocolate chips and 1 tsp cinnamon.",
  "Variation: swirl 80 g peanut butter through the batter.",
  "",
  "Tip: stop folding when flour streaks vanish; overmixing dries the crumb.",
  "Tip: bake on the middle rack so the loaf rises level, not domed.",
  "Tip: use black-spotted, fragrant bananas; pale ones give a bland cake.",
];

const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, lines.join("\n"), "utf8");
