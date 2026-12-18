# Night Market Tray Duel

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Ervan1702/night-market-tray-duel-makefun/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Ervan1702/night-market-tray-duel-makefun/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**42 dishes, 5 rival stalls, 7 nights.** A complete card game set in a night
market: out-serve the rival stall across the counter and steal their queue,
customer by customer. Every number in the HUD is real and playable.

## How it plays

- Each round the rival **telegraphs their intent**: lead flavour, tray power
  to beat, and how many customers change hands.
- Pick up to **3 dishes** from your hand of 5. The preview scores your tray
  live before you commit: dish values, the **flavour counter wheel**
  (▲ CHILI burns ◆ HONEY, ◆ sweetens ● LIME, ● cuts ■ SMOKE, ■ smothers ▲,
  +2 per counter dish), **PAIR +4**, **RUN OF 3 +7**, **all one flavour +6**,
  and tonight's **order ticket** (+2 per matching dish).
- Beat their power to steal customers; lose and they take yours. Fold a tray
  for −1 when the counter is wrong. Six specials (wild flavour, draw, steal,
  shield) hide in the 42-dish deck.
- Win a night by taking every customer, then **draft 1 of 3 dishes** into
  your deck. Seven nights against five named rivals — Lili Lime, Bimo Honey,
  Sari Smoke, Darto Chili, and Grandma Ratna, who invented this queue.

## Play

Open `game/index.html` in a desktop browser. Click dishes or press `1`–`5`,
`Enter` to SERVE, `F` to fold. No network requests, no build step, no
dependencies.

## Layout

- `game/src/dish-deck-42.js` — the 42-dish deck, flavours, draft pool.
- `game/src/flavour-counter-wheel.js` — tray scoring: counter wheel, combos, ticket.
- `game/src/rival-stall-ai.js` — five rival stalls and telegraphed intent.
- `game/src/campaign-seven-nights.js` — the seven-night campaign ladder.
- `game/src/render-night-market-table.js` — cards, portraits, string lights.
- `game/src/main-tray-duel.js` — the duel loop, screens, input.
- `main.ts` — copies `game/` + `screenshots/` out and writes `dossier.json`.
- `screenshots/` — real renders: table duel, title, victory, defeat.

MIT licensed. Original idea, art, and names.
