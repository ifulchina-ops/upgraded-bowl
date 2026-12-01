// One Pack, One Seriously Upgraded Bowl.
// Writes the recipe (UTF-8, 1-1000 chars) to /output/entry.txt.

const recipe = `ONE PACK, SERIOUSLY UPGRADED
Broth boost: 350 ml water, 1 tsp chicken stock powder, 1 tsp soy sauce, 1/2 tsp sugar, 1 tsp chili oil, 1 tsp sesame oil, 2 tsp lime juice.
Protein: 1 egg + 40 g shredded chicken (or 2 fish balls, halved).
Vegetables: 30 g baby spinach, 20 g bean sprouts, 1 spring onion sliced.
Toppings: 1 tsp fried shallots, chili flakes.
Steps: 1) Boil water on high. 2) Noodles in with stock powder, soy, sugar - 2 min. 3) Heat to medium, crack egg in, lid on - 1 min for jammy. 4) Add chicken + vegetables - 30 sec. 5) Off heat: stir in chili oil, sesame oil, lime. 6) Top with shallots, spring onion, chili flakes. Eat now.
Variation A, creamy: swap 100 ml water for coconut milk + 1/2 tsp curry powder.
Variation B, sour-spicy: add 1 tbsp tom yum paste + extra lime, drop the sugar.
Tips: Rich - bloom the chili oil in the hot broth before the noodles. Balanced - lime goes in last, off heat, so it stays bright. Not soggy - pull noodles 30 sec early; they finish in the bowl.`;

const outPath = "/output/entry.txt";

async function main(): Promise<void> {
  const fs = await import("node:fs");
  const path = await import("node:path");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, recipe + "\n", "utf8");
}

main();
