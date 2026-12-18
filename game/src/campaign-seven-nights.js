// campaign-seven-nights.js — seven nights, five rival stalls (the last two
// nights are rematches, hotter). Win a night by taking every customer;
// between nights, draft 1 of 3 dishes into the 42-card deck.

export const NIGHTS = [
  { night: 1, rival: 0, ticket: "lime" },
  { night: 2, rival: 1, ticket: "honey" },
  { night: 3, rival: 2, ticket: "smoke" },
  { night: 4, rival: 3, ticket: "chili" },
  { night: 5, rival: 4, ticket: "smoke" },
  { night: 6, rival: 3, ticket: "honey", rematch: true },
  { night: 7, rival: 4, ticket: "chili", rematch: true },
];
export const PLAYER_CUSTOMERS = 24;
export const HAND_SIZE = 5;
export const TRAY_SIZE = 3;
