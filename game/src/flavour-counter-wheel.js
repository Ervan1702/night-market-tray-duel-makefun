// flavour-counter-wheel.js — tray scoring: base values, the flavour counter
// wheel (CHILI burns HONEY, HONEY sweetens LIME, LIME cuts SMOKE, SMOKE
// smothers CHILI), pairs, runs, flushes and tonight's order ticket.

import { FLAVOURS } from "./dish-deck-42.js";

export function counterFlavourOf(flavour) {
  return Object.keys(FLAVOURS).find((k) => FLAVOURS[k].beats === flavour);
}

export function scoreTray(cards, rivalLeadFlavour, ticketFlavour) {
  const lines = [];
  let total = 0;
  const base = cards.reduce((s, c) => s + c.value, 0);
  total += base;
  lines.push({ label: `dishes ${cards.map((c) => c.value).join("+") || "0"}`, points: base });

  const counter = counterFlavourOf(rivalLeadFlavour);
  const counterCards = cards.filter((c) => c.flavour === counter || c.special === "wild");
  if (counterCards.length && rivalLeadFlavour) {
    const pts = counterCards.length * 2;
    total += pts;
    const f = FLAVOURS[counter], r = FLAVOURS[rivalLeadFlavour];
    lines.push({ label: `COUNTER ${f.shape} ${f.verb} ${r.shape} x${counterCards.length}`, points: pts, hot: true });
  }

  const values = cards.map((c) => c.value);
  const counts = {};
  values.forEach((v) => (counts[v] = (counts[v] || 0) + 1));
  if (Object.values(counts).some((n) => n >= 2)) {
    total += 4;
    lines.push({ label: "PAIR +4", points: 4, hot: true });
  }
  const sorted = [...new Set(values)].sort((a, b) => a - b);
  if (sorted.length >= 3 && sorted[2] - sorted[0] === 2) {
    total += 7;
    lines.push({ label: "RUN OF 3 +7", points: 7, hot: true });
  }
  const flavours = cards.map((c) => c.flavour).filter((f) => f !== "wild");
  if (cards.length === 3 && flavours.length >= 2 && new Set(flavours).size === 1) {
    total += 6;
    lines.push({ label: `ALL ${FLAVOURS[flavours[0]].name} +6`, points: 6, hot: true });
  }
  const ticketCards = cards.filter((c) => c.flavour === ticketFlavour);
  if (ticketCards.length) {
    const pts = ticketCards.length * 2;
    total += pts;
    lines.push({ label: `ORDER TICKET ${FLAVOURS[ticketFlavour].shape} x${ticketCards.length}`, points: pts });
  }
  return { total, lines };
}
