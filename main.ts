// One Pack, One Seriously Upgraded Bowl — R2.
// Dan dan peanut-sesame upgrade for a single pack of instant noodles.
// Writes the recipe (UTF-8, 1-1000 chars) to /output/entry.txt.

const recipe = `ONE PACK, DAN DAN UPGRADED (1 pack noodles)
Broth boost: 350 ml water, 1 tsp stock powder, 1 tbsp peanut butter, 1 tbsp chili crisp, 1 tsp soy, 2 tsp black vinegar, 1/2 tsp sugar, 1/4 tsp Sichuan pepper.
Protein: 50 g minced chicken, 1 egg. Veg: 40 g bok choy, 20 g sprouts, 1 spring onion. Toppings: 1 tbsp peanuts, crushed, 1/2 tsp sesame, chili crisp.
Steps: 1) Bowl: whisk peanut butter, chili crisp, soy, vinegar, sugar, pepper + 3 tbsp hot water smooth. 2) Medium-high, 1 tsp oil, mince 3 min, break up, no pink. 3) Water + stock in, boil high, noodles 2 min. 4) Low, egg in, lid 1 min (white set, yolk soft); veg last 30 sec. 5) Pour over paste, stir 10 sec. 6) Top, eat now.
Variation A, vegan: 80 g crumbled tofu for mince, mushroom stock, same paste.
Variation B, dry: drain, keep 60 ml water, toss in loosened paste.
Tips: Rich - smooth paste melts silky, no clumps. Balanced - vinegar off boil stays bright; +1 tsp if flat. Not soggy - pull noodles 30 sec early; they finish in broth.`;

const outPath = "/output/entry.txt";

async function main(): Promise<void> {
  const fs = await import("node:fs");
  const path = await import("node:path");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, recipe + "\n", "utf8");
}

main();
