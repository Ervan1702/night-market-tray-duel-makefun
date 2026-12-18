// main-tray-duel.js — the duel loop: read the rival's telegraphed intent,
// pick up to 3 dishes for your tray, watch the live preview, SERVE, steal
// their customers. Seven nights, a draft between each, one stall standing.

import { buildDishDeck42, DRAFT_POOL, FLAVOURS, mulberry32, shuffled } from "./dish-deck-42.js";
import { scoreTray } from "./flavour-counter-wheel.js";
import { RIVALS, telegraphIntent } from "./rival-stall-ai.js";
import { NIGHTS, PLAYER_CUSTOMERS, HAND_SIZE, TRAY_SIZE } from "./campaign-seven-nights.js";
import { dishCardHTML, portraitSVG, stringLightsHTML, counterWheelHTML, PLAYER } from "./render-night-market-table.js";

const stage = document.getElementById("stage");
const status = document.getElementById("status");
const params = new URLSearchParams(location.search);
const shot = params.get("shot");
let rng = mulberry32(Number(params.get("seed") || 20261218));

const S = {
  screen: "title", nightIdx: 0, deck: [], discard: [], hand: [], selected: new Set(),
  you: PLAYER_CUSTOMERS, rivalLife: 0, intent: null, round: 1, banner: "", shield: false,
  drafted: [], wins: 0, lastResult: null,
};

function fitStage() {
  const scale = Math.min(innerWidth / 1280, innerHeight / 720);
  stage.style.transform = `translate(-50%,-50%) scale(${scale})`;
}
addEventListener("resize", fitStage); fitStage();

function night() { return NIGHTS[S.nightIdx]; }
function rival() { return RIVALS[night().rival]; }

function startCampaign() {
  S.deck = shuffled(buildDishDeck42(), rng);
  S.drafted = []; S.wins = 0; S.nightIdx = 0;
  startNight();
}
function startNight() {
  if (S.nightIdx > 0) { S.deck = shuffled([...S.deck, ...S.discard, ...S.hand], rng); }
  S.discard = []; S.hand = []; S.selected.clear(); S.round = 1; S.shield = false;
  S.you = PLAYER_CUSTOMERS; S.rivalLife = rival().customers + (night().rematch ? 4 : 0);
  drawToHand();
  S.intent = telegraphIntent(rival(), night().night, S.round, rng);
  S.banner = `${rival().name}: “${rival().line}”`;
  S.screen = "table"; render();
}
function drawToHand() {
  while (S.hand.length < HAND_SIZE) {
    if (!S.deck.length) { S.deck = shuffled(S.discard, rng); S.discard = []; }
    if (!S.deck.length) break;
    S.hand.push(S.deck.pop());
  }
}
function selectedCards() { return [...S.selected].map((i) => S.hand[i]).filter(Boolean); }
function preview() { return scoreTray(selectedCards(), S.intent.leadFlavour, night().ticket); }

function serve() {
  const cards = selectedCards();
  if (!cards.length) return;
  const { total } = preview();
  const stake = S.intent.stake;
  let text, floater = null;
  if (total > S.intent.power) {
    S.rivalLife -= stake; S.you += Math.min(stake, 4);
    text = `YOUR TRAY ${total} BEATS ${S.intent.power}!`;
    floater = { text: `−${stake} customers`, cls: "", x: 430, y: 120 };
  } else if (total === S.intent.power) {
    text = `TIED AT ${total} — the queue splits!`;
  } else if (S.shield) {
    S.shield = false; text = `BIG UMBRELLA blocks ${rival().name}!`;
  } else {
    S.you -= stake;
    text = `${rival().name} SERVES ${S.intent.power} — you lose ${stake}!`;
    floater = { text: `−${stake} customers`, cls: "bad", x: 120, y: 430 };
  }
  for (const c of cards) {
    if (c.special === "steal") { S.rivalLife -= 2; S.you += 2; }
    if (c.special === "shield") S.shield = true;
    if (c.special === "draw" && S.deck.length) S.hand.push(S.deck.pop());
  }
  S.discard.push(...cards);
  S.hand = S.hand.filter((_, i) => !S.selected.has(i));
  S.selected.clear(); S.round++;
  S.banner = text; S.lastResult = floater;
  if (S.rivalLife <= 0) return nightWon();
  if (S.you <= 0) { S.screen = "defeat"; return render(); }
  drawToHand();
  S.intent = telegraphIntent(rival(), night().night, S.round, rng);
  render();
}
function fold() {
  // Folding is cheap in customers but expensive in cards: the whole hand
  // is served to the discard and redrawn, so it can never be a free reroll
  // of the rival's intent with the same dishes.
  S.you -= 1; S.banner = `You fold — ${rival().name} takes 1, fresh hand drawn.`;
  S.discard.push(...S.hand);
  S.hand = [];
  S.selected.clear(); S.round++;
  if (S.you <= 0) { S.screen = "defeat"; return render(); }
  drawToHand();
  S.intent = telegraphIntent(rival(), night().night, S.round, rng);
  render();
}
function nightWon() {
  S.wins++;
  if (S.nightIdx >= NIGHTS.length - 1) { S.screen = "victory"; return render(); }
  S.screen = "draft"; render();
}
function draftPick(card) {
  S.drafted.push(card); S.deck.push(card);
  S.nightIdx++; startNight();
}

function ladderHTML() {
  return `<div class="ladder">${NIGHTS.map((n, i) =>
    `<div class="rung ${i < S.nightIdx ? "done" : i === S.nightIdx ? "now" : ""}">N${n.night}<br>${RIVALS[n.rival].name.split(" ").pop()}</div>`).join("")}</div>`;
}

function tableHTML() {
  const r = rival(), f = FLAVOURS[S.intent.leadFlavour], t = FLAVOURS[night().ticket];
  const p = preview(), cards = selectedCards();
  const win = p.total > S.intent.power;
  const verdict = !cards.length ? "PICK UP TO 3 DISHES"
    : win ? `WIN — steal ${S.intent.stake} customers!`
    : p.total === S.intent.power ? "TIE — queue splits"
    : `LOSE — ${r.name} takes ${S.intent.stake}`;
  return `<div class="screen">
    <div class="awning"></div>${stringLightsHTML()}<div class="counter"></div>
    <div class="topbar">
      <div class="plate">${portraitSVG(r)}<div><div class="who">${r.name}</div><div class="sub">${r.title}</div></div>
        <div class="life"><b>${Math.max(0, S.rivalLife)}</b><span>CUSTOMERS</span></div></div>
      <div class="plate nightbox"><b>NIGHT ${night().night}/7</b><span>ROUND ${S.round} · ${S.wins} STALLS BEATEN</span></div>
      <div class="ticket"><span>ORDER TICKET</span><b style="color:${t.dark}">${t.shape} ${t.name} +2</b></div>
      <div class="plate deckbox"><div><b>${S.deck.length}</b><span>DECK / 42</span></div><div><b>${S.discard.length}</b><span>SERVED</span></div></div>
    </div>
    <div class="intent"><div class="lab">${r.name} INTENDS</div>
      <div class="big">serves <b>${S.intent.power}</b> <span style="color:${f.dark}">${f.shape} ${f.name}</span> · stake ${S.intent.stake}</div></div>
    <div class="rivalhand">
      <div class="back">≋</div><div class="back">≋</div>
      <div class="back lead"><b>${Math.ceil(S.intent.power / 2)}</b><span>${f.shape} ${f.name} LEAD</span></div>
      <div class="back">≋</div><div class="back">≋</div>
    </div>
    <div class="panel wheelpanel">${counterWheelHTML()}</div>
    <div class="panel preview"><h3>YOUR TRAY PREVIEW</h3>
      <div class="versus"><b>${p.total}</b><span>vs</span><b class="rival">${S.intent.power}</b></div>
      <div class="verdict ${cards.length && !win ? "lose" : ""}">${verdict}</div>
      <ul>${p.lines.map((l) => `<li class="${l.hot ? "hot" : ""}"><span>${l.label}</span><span>+${l.points}</span></li>`).join("")}</ul>
    </div>
    ${S.banner ? `<div class="banner">${S.banner}</div>` : ""}
    ${ladderHTML()}
    <div class="queue"><div class="qlab">YOUR QUEUE</div><div class="heads">${Array.from({ length: Math.min(10, Math.max(0, S.you)) }, (_, i) =>
      `<i style="background:${["#f2c29b", "#c68642", "#e0ac69", "#a9714b", "#ffd9a0"][i % 5]}"></i>`).join("")}</div></div>
    <div class="hint">Click dishes or press 1–5 · counter the lead flavour · Enter = SERVE</div>
    <div class="plate youplate">${portraitSVG(PLAYER)}<div><div class="who">YOUR STALL</div><div class="sub">${S.shield ? "umbrella up ☂" : "42-dish deck"}</div></div>
      <div class="life" style="background:#2a9d8f"><b>${Math.max(0, S.you)}</b><span>CUSTOMERS</span></div></div>
    <div class="hand">${S.hand.map((c, i) => dishCardHTML(c, { selected: S.selected.has(i), key: String(i + 1), index: i })).join("")}</div>
    <div class="actions"><button class="serve" id="serve">SERVE! ⏎</button>
      <button class="fold" id="fold">FOLD (−1 · new hand)</button></div>
    ${S.lastResult ? `<div class="floater ${S.lastResult.cls}" style="left:${S.lastResult.x}px;top:${S.lastResult.y}px">${S.lastResult.text}</div>` : ""}
  </div>`;
}

function titleHTML() {
  return `<div class="screen"><div class="awning"></div>${stringLightsHTML()}<div class="counter"></div>
    <div class="center-screen">
      <div class="game-title">NIGHT MARKET<br>TRAY DUEL</div>
      <div class="game-sub">Out-serve the rival stall. Steal their queue.</div>
      <div class="scale-row"><div><b>42</b><span>DISHES</span></div><div><b>5</b><span>RIVAL STALLS</span></div><div><b>7</b><span>NIGHTS</span></div><div><b>4</b><span>FLAVOURS</span></div></div>
      <div class="rival-row">${RIVALS.map((r) => `<div class="rival-card" style="--c:${r.awning}">${portraitSVG(r, 70)}<div class="nm">${r.name}</div><div class="tt">${r.title}</div></div>`).join("")}</div>
      <div class="howto">Read the telegraphed intent → build a 3-dish tray → counter the lead flavour.<br>▲ CHILI burns ◆ HONEY · ◆ sweetens ● LIME · ● cuts ■ SMOKE · ■ smothers ▲</div>
      <button class="serve" id="play" style="margin-top:16px">OPEN THE STALL ▶</button>
    </div></div>`;
}

function endHTML(won) {
  return `<div class="screen"><div class="awning"></div>${stringLightsHTML()}<div class="counter"></div>
    <div class="center-screen" style="padding-top:64px">
      <div class="big-word ${won ? "" : "loss"}">${won ? "STALL OF<br>THE NIGHT!" : "THE LAMPS<br>GO OUT"}</div>
      <div class="final-score">${won
        ? `7/7 nights won · ${Math.max(0, S.you)} customers still queueing at YOUR stall`
        : `${rival().name} takes your queue on night ${night().night}/7 · ${S.wins} stalls beaten`}</div>
      <div class="scale-row"><div><b>${S.wins}/7</b><span>NIGHTS WON</span></div><div><b>${S.drafted.length}</b><span>DISHES DRAFTED</span></div><div><b>${42 + S.drafted.length}</b><span>DECK SIZE</span></div></div>
      <div class="hand" style="position:static;transform:none;margin-top:12px">${S.hand.slice(0, 5).map((c) => dishCardHTML(c)).join("")}</div>
      <button class="serve" id="again" style="margin-top:16px">NEXT NIGHT MARKET ▶</button>
    </div></div>`;
}

function draftHTML() {
  const picks = shuffled(DRAFT_POOL, rng).slice(0, 3);
  S._picks = picks;
  return `<div class="screen"><div class="awning"></div>${stringLightsHTML()}<div class="counter"></div>
    <div class="center-screen" style="padding-top:86px">
      <div class="big-word" style="font-size:76px">${rival().name} BEATEN!</div>
      <div class="game-sub">Night ${night().night}/7 won · draft 1 dish into your ${42 + S.drafted.length}-card deck</div>
      <div class="draft-row">${picks.map((c, i) => dishCardHTML(c, { key: String(i + 1), index: i })).join("")}</div>
      <div class="howto">Tomorrow: ${RIVALS[NIGHTS[S.nightIdx + 1].rival].name} — ${RIVALS[NIGHTS[S.nightIdx + 1].rival].title}</div>
    </div></div>`;
}

function render() {
  stage.innerHTML = S.screen === "title" ? titleHTML()
    : S.screen === "victory" ? endHTML(true)
    : S.screen === "defeat" ? endHTML(false)
    : S.screen === "draft" ? draftHTML()
    : tableHTML();
  status.textContent = `Night ${night().night} of 7. You ${S.you} customers, ${rival().name} ${S.rivalLife}.`;
  stage.querySelectorAll(".card").forEach((el) => el.addEventListener("click", () => pickCard(Number(el.dataset.index))));
  const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener("click", fn); };
  on("serve", serve); on("fold", fold);
  on("play", startCampaign); on("again", () => { S.screen = "title"; render(); });
}
function pickCard(i) {
  if (S.screen === "draft") return draftPick(S._picks[i]);
  if (S.screen !== "table") return;
  if (S.selected.has(i)) S.selected.delete(i);
  else if (S.selected.size < TRAY_SIZE) S.selected.add(i);
  S.lastResult = null;
  render();
}
addEventListener("keydown", (e) => {
  if (e.key >= "1" && e.key <= "5") pickCard(Number(e.key) - 1);
  else if (e.key === "Enter" || e.key === " ") {
    if (S.screen === "title") startCampaign();
    else if (S.screen === "table") serve();
  } else if (e.key.toLowerCase() === "f" && S.screen === "table") fold();
});

// Deterministic screenshot states: real game states, seeded, for the dossier.
function shotState(name) {
  rng = mulberry32(7);
  S.deck = shuffled(buildDishDeck42(), rng);
  const take = (id) => { const i = S.deck.findIndex((c) => c.id === id); return S.deck.splice(i, 1)[0]; };
  if (name === "title") { S.screen = "title"; return render(); }
  S.nightIdx = 2; // night 3 vs Sari Smoke
  S.hand = [take("lime-8"), take("lime-5"), take("chili-5"), take("honey-0"), take("smoke-8")];
  S.discard = S.deck.splice(0, 13);
  S.you = 24; S.rivalLife = 14; S.round = 6; S.wins = 2;
  S.intent = { leadFlavour: "smoke", power: 24, stake: 4 };
  S.selected = new Set([0, 1, 2]);
  S.banner = "PAIR +4 · COUNTER!";
  if (name === "victory") {
    S.nightIdx = 6; S.wins = 7; S.drafted = DRAFT_POOL.slice(0, 6); S.screen = "victory";
  } else if (name === "defeat") {
    // Two stalls beaten means two dishes were drafted on the way here.
    S.you = 0; S.rivalLife = 11; S.wins = 2; S.drafted = DRAFT_POOL.slice(0, 2); S.screen = "defeat";
  } else S.screen = "table";
  render();
}
if (shot) shotState(shot); else render();
