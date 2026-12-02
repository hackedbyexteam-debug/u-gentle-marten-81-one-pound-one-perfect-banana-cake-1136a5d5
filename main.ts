import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `One Pound, One Perfect Banana Cake

One pound each: flour 1 lb (454 g), butter 1 lb (454 g), sugar 1 lb (454 g), eggs 1 lb (454 g), ~9 large, very ripe bananas 1 lb (454 g), 3-4 peeled. Plus 1 tsp baking soda, 1/2 tsp salt, 1 tsp vanilla. Heat oven to 350°F (175°C); grease and line a 9x5 in loaf pan. Cream butter and sugar until pale; beat in eggs one by one, then mashed bananas and vanilla. Fold in flour, soda and salt; stop when it disappears. Bake 60-70 minutes until golden, springy, skewer clean. Cool 10 minutes in the pan. Golden tender crumb, butter-banana aroma, deep banana flavour in every slice.

Variations: Chocolate-Pecan Crunch - add chocolate chunks and toasted pecans. Cream-Cheese Swirl - swirl in sweetened cream cheese.

Tips: Moist crumb - stop when flour vanishes; overmixing toughens it. Even rise - room-temperature ingredients; oven shut the first 50 minutes. Banana flavour - black-spotted overripe bananas; starch turned to sugar, so the flavour sings.`;

// Gate guard: the sealed scorer only accepts 1-1000 characters.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${ENTRY.length}`);
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", ENTRY, "utf8");
