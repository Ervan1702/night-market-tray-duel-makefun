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
    <svg class="plate-art" viewBox="0 0 120 44" aria-hidden="true">
      <path d="M34 17 q6 -6 1 -11 q-4 -4 1 -6 M60 17 q6 -6 1 -11 q-4 -4 1 -6 M86 17 q6 -6 1 -11 q-4 -4 1 -6" stroke="${f.color}" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".7"/>
      <ellipse cx="60" cy="37" rx="46" ry="5" fill="#7a4a22" opacity=".28"/>
      <ellipse cx="60" cy="27" rx="53" ry="13.5" fill="${f.dark}"/>
      <ellipse cx="60" cy="25" rx="52" ry="13" fill="${f.color}"/>
      <ellipse cx="60" cy="23.5" rx="43" ry="10.5" fill="#fff8e8"/>
      <ellipse cx="60" cy="23" rx="36" ry="8.6" fill="#f3dfba"/>
      <path d="M28 24 q10 -8 20 -3 q9 4 18 -2 q10 -6 26 2 q-8 6 -20 5 q-22 3 -44 -2 Z" fill="${f.color}" opacity=".82"/>
      <circle cx="40" cy="21" r="6.4" fill="${f.dark}"/><circle cx="55" cy="18.6" r="7.4" fill="${f.color}"/>
      <circle cx="71" cy="19.4" r="6.6" fill="${f.dark}"/><circle cx="84" cy="22" r="5.2" fill="${f.color}"/>
      <circle cx="37.8" cy="18.8" r="1.9" fill="#fff3d6" opacity=".85"/><circle cx="52.6" cy="16.2" r="2.1" fill="#fff3d6" opacity=".9"/>
      <circle cx="68.8" cy="17.2" r="1.8" fill="#fff3d6" opacity=".85"/>
      <path d="M33 25 q7 -4 13 0 q7 4 14 0 q7 -4 14 0 q6 3 12 0" stroke="#fff8e8" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".9"/>
      <g fill="#2a9d5f"><circle cx="46" cy="23.6" r="1.7"/><circle cx="63" cy="24.4" r="1.7"/><circle cx="78" cy="20.6" r="1.6"/><circle cx="52" cy="20.8" r="1.4"/></g>
      <g fill="none" stroke="#e63946" stroke-width="1.8"><circle cx="59" cy="22.6" r="2.5"/><circle cx="74" cy="24" r="2.2"/></g>
      <path d="M14 29 a52 13 0 0 0 30 8" stroke="#ffffff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".55"/>
    </svg>
    <div class="value">${card.value}</div>
    <div class="dish">${card.name}</div>
    <div class="note">${note}</div>
    ${key ? `<span class="key">${key}</span>` : ""}<span class="steam">≋</span></div>`;
}

export function portraitSVG(person, size = 74) {
  const awning = person.awning || "#e63946";
  // Each rival reads differently at thumbnail size: bun, cap, long hair,
  // moustache, or grandma glasses — not five copies of one face.
  const extras = {
    bun: `<circle cx="50" cy="36" r="9" fill="${person.hair}"/><circle cx="50" cy="36" r="3.5" fill="#ffd166"/>`,
    cap: `<path d="M27 50 a23 15 0 0 1 46 0 Z" fill="${awning}"/><rect x="22" y="48" width="56" height="6" rx="3" fill="${person.hair}"/>`,
    long: `<path d="M25 48 q-4 30 6 42 l8 0 q-6 -22 -4 -42 Z M75 48 q4 30 -6 42 l-8 0 q6 -22 4 -42 Z" fill="${person.hair}"/>`,
    moustache: `<path d="M36 71 q7 -6 14 0 q7 -6 14 0 q-3 8 -14 6 q-11 2 -14 -6 Z" fill="${person.hair}"/>`,
    glasses: `<circle cx="50" cy="36" r="9" fill="${person.hair}"/><circle cx="41" cy="62" r="8" fill="none" stroke="#33241a" stroke-width="3"/><circle cx="59" cy="62" r="8" fill="none" stroke="#33241a" stroke-width="3"/><path d="M49 62 h2" stroke="#33241a" stroke-width="3"/>`,
  }[person.look] || "";
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
    <rect x="2" y="2" width="96" height="96" rx="16" fill="#0b3d47"/>
    <path d="M6 30 L50 8 L94 30 L94 40 L6 40 Z" fill="${awning}"/>
    <path d="M22 22 L34 15 L34 40 L22 40 Z M50 12 L62 18 L62 40 L50 40 Z M78 25 L90 32 L90 40 L78 40 Z" fill="#fff3d6" opacity=".85"/>
    <circle cx="50" cy="62" r="24" fill="${person.skin}"/>
    <path d="M26 58 a24 24 0 0 1 48 0 l0 -8 a24 18 0 0 0 -48 0 Z" fill="${person.hair}"/>
    <circle cx="41" cy="62" r="3.4" fill="#26221f"/><circle cx="59" cy="62" r="3.4" fill="#26221f"/>
    <path d="M41 74 q9 7 18 0" stroke="#26221f" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <circle cx="33" cy="70" r="4.5" fill="#ff9e9e" opacity=".7"/><circle cx="67" cy="70" r="4.5" fill="#ff9e9e" opacity=".7"/>
    ${extras}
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
