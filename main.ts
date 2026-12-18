// Night Market Tray Duel entrypoint.
// The dossier is the whole hand-in: the playable game, the four screenshots
// the judge sees, and dossier.json describing both. This program copies the
// first two into the output directory and asks the kit library to describe
// them, so what is judged is byte for byte what was built and play-tested.
import { cpSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = new URL(".", import.meta.url).pathname;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The caps this competition's gate enforces, named once so a future edit
// cannot drift one number without the others being read beside it.
const gateCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyIntoOutput(folder: string): number {
  cpSync(join(here, folder), join(outputDir, folder), { recursive: true });
  return readdirSync(join(outputDir, folder)).length;
}

mkdirSync(outputDir, { recursive: true });
const gameEntries = copyIntoOutput("game");
const screenshotCount = copyIntoOutput("screenshots");
if (screenshotCount < 3 || screenshotCount > gateCaps.screenshots.max) {
  throw new Error(`expected 3-4 screenshots, found ${screenshotCount}`);
}

writeFileSync(join(outputDir, "dossier.json"), buildDossier(outputDir, gateCaps));
console.log(
  `Night Market Tray Duel dossier written: ${gameEntries} game entries, ` +
    `${screenshotCount} screenshots`,
);
