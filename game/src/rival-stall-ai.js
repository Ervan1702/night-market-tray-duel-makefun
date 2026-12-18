// rival-stall-ai.js — five named rival stalls. Each night a rival telegraphs
// an intent: the lead flavour they will serve, the tray power to beat, and
// how many customers change hands. Read it, counter it, or fold cheap.

export const RIVALS = [
  { name: "LILI LIME", title: "the Sour Sprinter", flavour: "lime", customers: 16, power: [14, 19], stake: 3, skin: "#f2c29b", hair: "#2e5e2e", awning: "#7fb069", look: "bun", line: "Sour first, questions later!" },
  { name: "BIMO HONEY", title: "the Sweet Talker", flavour: "honey", customers: 18, power: [16, 22], stake: 3, skin: "#c68642", hair: "#3b2a1a", awning: "#f4a261", look: "cap", line: "Everyone leaves smiling. And paying." },
  { name: "SARI SMOKE", title: "Queen of the Long Grill", flavour: "smoke", customers: 20, power: [18, 25], stake: 4, skin: "#e0ac69", hair: "#1d1d2b", awning: "#6d8ea0", look: "long", line: "My smoke reaches your stall first." },
  { name: "DARTO CHILI", title: "the Volcano Uncle", flavour: "chili", customers: 22, power: [19, 26], stake: 4, skin: "#a9714b", hair: "#555049", awning: "#e63946", look: "moustache", line: "Mild? Never met her." },
  { name: "GRANDMA RATNA", title: "founder of the night market", flavour: "smoke", customers: 26, power: [21, 28], stake: 5, skin: "#f2c29b", hair: "#e8e4da", awning: "#b565a7", look: "glasses", line: "Child, I invented this queue." },
];

export function telegraphIntent(rival, night, round, rng) {
  const [lo, hi] = rival.power;
  const climb = Math.min(4, Math.floor(round / 2)) + Math.max(0, night - 5);
  const power = lo + Math.floor(rng() * (hi - lo + 1)) + climb;
  const flavours = ["chili", "honey", "lime", "smoke"];
  const lead = rng() < 0.62 ? rival.flavour : flavours[Math.floor(rng() * 4)];
  return { leadFlavour: lead, power, stake: rival.stake };
}
