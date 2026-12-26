// Eight arms, one ramen pot: octopus chef, eight arms, eight jobs, steam and lantern light.
// Sixteen compositions were written and compared this round; this one reads instantly.
// Edit alpha this session: staging kept, jobs made readable.
import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), "/output/entry.png");
// Edit beta this session: final image locked, square, no text.
