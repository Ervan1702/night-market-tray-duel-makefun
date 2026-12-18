// render-night-market-table.js — drawing the stall: dish cards with giant
// values, rival portraits under their awnings, string lights, ticket panels.

import { FLAVOURS } from "./dish-deck-42.js";

export function dishCardHTML(card, { selected = false, key = "", index = -1 } = {}) {
  const f = card.flavour === "wild"
    ? { name: "SPECIAL", shape: "★", color: "#b565a7", dark: "#6d2e63" }
    : FLAVOURS[card.flavour];
  const note = card.note || `${f.shape} ${f.verb} ${FLAVOURS[f.beats]?.name ?? ""}`;
  return `<div class="card ${selected ? "sel" : ""}" data-index="${index}" style="--c:${f.color};--d:${f.dark}" role="button" aria-label="${card.name}, value ${card.value}">
    <div class="head"><span class="fl">${f.name}</span><span class="shape">${f.shape}</span></div>
    <div class="mark" style="color:${f.color}">${f.shape}</div>
    <div class="value">${card.value}</div>
    <div class="dish">${card.name}</div>
    <div class="note">${note}</div>
    ${key ? `<span class="key">${key}</span>` : ""}<span class="steam">≋</span></div>`;
}

export function portraitSVG(person, size = 74) {
  const awning = person.awning || "#e63946";
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
    <rect x="2" y="2" width="96" height="96" rx="16" fill="#0b3d47"/>
    <path d="M6 30 L50 8 L94 30 L94 40 L6 40 Z" fill="${awning}"/>
    <path d="M22 22 L34 15 L34 40 L22 40 Z M50 12 L62 18 L62 40 L50 40 Z M78 25 L90 32 L90 40 L78 40 Z" fill="#fff3d6" opacity=".85"/>
    <circle cx="50" cy="62" r="24" fill="${person.skin}"/>
    <path d="M26 58 a24 24 0 0 1 48 0 l0 -8 a24 18 0 0 0 -48 0 Z" fill="${person.hair}"/>
    <circle cx="41" cy="62" r="3.4" fill="#26221f"/><circle cx="59" cy="62" r="3.4" fill="#26221f"/>
    <path d="M41 74 q9 7 18 0" stroke="#26221f" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <circle cx="33" cy="70" r="4.5" fill="#ff9e9e" opacity=".7"/><circle cx="67" cy="70" r="4.5" fill="#ff9e9e" opacity=".7"/>
  </svg>`;
}

export const PLAYER = { name: "YOU", skin: "#f2c29b", hair: "#26221f", awning: "#2a9d8f" };

export function stringLightsHTML() {
  const colours = ["#ffd166", "#ff8fa3", "#7bf1a8", "#8ecae6", "#f4a261"];
  let bulbs = "";
  for (let i = 0; i < 26; i++) {
    bulbs += `<i style="background:${colours[i % 5]};color:${colours[i % 5]};animation-delay:${(i % 7) * 0.22}s"></i>`;
  }
  return `<div class="lights">${bulbs}</div>`;
}

export function counterWheelHTML() {
  const row = (a, b) => {
    const fa = FLAVOURS[a], fb = FLAVOURS[b];
    return `<p><span style="color:${fa.color}">${fa.shape} ${fa.name}</span> ${fa.verb} <span style="color:${fb.color}">${fb.shape} ${fb.name}</span> <b>+2</b></p>`;
  };
  return `<h3>FLAVOUR COUNTER WHEEL</h3>
    ${row("chili", "honey")}${row("honey", "lime")}${row("lime", "smoke")}${row("smoke", "chili")}
    <div class="combo">PAIR <b>+4</b> · RUN OF 3 <b>+7</b><br>ALL ONE FLAVOUR <b>+6</b> · TICKET <b>+2</b> each</div>`;
}
