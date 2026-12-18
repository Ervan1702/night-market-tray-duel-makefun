// dish-deck-42.js — the 42-dish night-market deck: 4 flavours x 9 dishes
// plus 6 specials. Every dish is a real card the player can draw and serve.

export const FLAVOURS = {
  chili: { name: "CHILI", shape: "▲", color: "#e63946", dark: "#8f1d2c", beats: "honey", verb: "burns" },
  honey: { name: "HONEY", shape: "◆", color: "#f4a261", dark: "#9a5a1e", beats: "lime", verb: "sweetens" },
  lime:  { name: "LIME",  shape: "●", color: "#7fb069", dark: "#3f6212", beats: "smoke", verb: "cuts" },
  smoke: { name: "SMOKE", shape: "■", color: "#6d8ea0", dark: "#33566b", beats: "chili", verb: "smothers" },
};
export const FLAVOUR_KEYS = Object.keys(FLAVOURS);

const DISHES = {
  chili: ["Sambal Volcano", "Bird-Chili Wings", "Rendang Ember", "Fire Noodles", "Chili Crab Claw", "Pepper Satay", "Dragon Soup", "Ember Corn", "Last-Chili Dare"],
  honey: ["Honey Glaze Bun", "Palm-Sugar Pudding", "Golden Banana", "Honeycomb Tea", "Caramel Tofu", "Sweet Martabak", "Amber Jelly", "Honey Peanuts", "Queen-Bee Cake"],
  lime:  ["Lime Leaf Salad", "Sour Mango Slaw", "Citrus Broth", "Green Papaya Cup", "Lime Soda Fizz", "Tamarind Eggs", "Herb Rice Parcel", "Pickle Platter", "First-Lime Bite"],
  smoke: ["Charcoal Satay", "Smoked Duck Slice", "Grill-Mark Corn", "Ash-Baked Yam", "Smoky Eggplant", "Ember Fish Cake", "Coal-Kissed Tofu", "Night-Grill Ribs", "Last-Smoke Skewer"],
};
const VALUES = [2, 3, 4, 5, 6, 6, 7, 8, 9];

export function buildDishDeck42() {
  const deck = [];
  for (const flavour of FLAVOUR_KEYS) {
    DISHES[flavour].forEach((name, i) => {
      deck.push({ id: `${flavour}-${i}`, name, flavour, value: VALUES[i], special: null });
    });
  }
  deck.push(
    { id: "sp-sambal", name: "Extra Sambal", flavour: "wild", value: 5, special: "wild", note: "counts as any flavour" },
    { id: "sp-tea", name: "Free Iced Tea", flavour: "wild", value: 3, special: "draw", note: "+3 and draw 1" },
    { id: "sp-neon", name: "Neon Sign", flavour: "wild", value: 4, special: "steal", note: "steal 2 customers" },
    { id: "sp-umbrella", name: "Big Umbrella", flavour: "wild", value: 4, special: "shield", note: "block the next loss" },
    { id: "sp-recipe", name: "Grandma's Recipe", flavour: "wild", value: 7, special: "wild", note: "counts as any flavour" },
    { id: "sp-bell", name: "Dinner Bell", flavour: "wild", value: 6, special: "draw", note: "+6 and draw 1" },
  );
  return deck; // exactly 42
}

export const DRAFT_POOL = [
  { id: "dr-volcano", name: "Twin Volcano", flavour: "chili", value: 10, special: null, note: "drafted dish" },
  { id: "dr-orchard", name: "Orchard Honey Pot", flavour: "honey", value: 10, special: null, note: "drafted dish" },
  { id: "dr-garden", name: "Garden Lime Tower", flavour: "lime", value: 10, special: null, note: "drafted dish" },
  { id: "dr-kiln", name: "Kiln-Smoke Feast", flavour: "smoke", value: 10, special: null, note: "drafted dish" },
  { id: "dr-feast", name: "Whole-Market Feast", flavour: "wild", value: 8, special: "wild", note: "any flavour" },
  { id: "dr-lantern", name: "Paper Lantern Row", flavour: "wild", value: 5, special: "steal", note: "steal 2 customers" },
];

export function shuffled(cards, rng) {
  const out = cards.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
