import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-200 chars, not only whitespace.
// Brief: one line, a newspaper headline from crypto's last day. Judge
// (z-ai/glm-5.3-flash, pairwise, veteran newspaper editor): (1) is a headline
// from crypto's last day, (2) funniest, (3) sharpest, (4) reads like a real
// newspaper headline, (5) one line, no explanation. Top 3 pay $1/$0.60/$0.40.
const MAX_CHARS = 200;

// Winner-study rounds 3-4: premise fresh - "crypto dies at 17, landfill
// search year 12, memecoins hold vigil" has 0 hits in used-premises.md;
// the dev leaderboard hides entry texts in blind rounds, so no board
// collision could be read (noted as a limit). Shells copied from classic
// newspaper obituary headlines: (1) "X DIES AT N" death-notice voice,
// (2) one concrete scene + a count (landfill search, year 12; 47,000
// memecoins), (3) short kicker that lands instead of explaining.
// Concrete object: the landfill search for the last wallet. Countable:
// year 12, 47,000 memecoins. Three beats: dies at 17 -> search enters
// year 12 -> memecoins hold vigil. Kicker "47,000 Memecoins Hold Vigil"
// (4 words), ends on the image, no explanation.
// 98 chars = 49.0% of the 200 gate, one line.
// (Second pass: wording confirmed - "Landfill Search" stays, "47,000" is the
// one count; the "exchanges close Monday" shell was not reused.)
const ENTRY =
  "Crypto Dies at 17; Landfill Search for the Last Wallet Enters Year 12, 47,000 Memecoins Hold Vigil";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
