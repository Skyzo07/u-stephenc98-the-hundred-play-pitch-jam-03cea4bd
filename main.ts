import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Hundred-Play Pitch Jam — one four-line pitch for an original game.
// The judge reads /output/entry.txt, so the program writes the exact text
// there (and prints it too). The pitch is exactly 4 lines, 103 words,
// 573 characters — inside the 120-word / 800-character limits.
const pitch = `Name: Paperwing Post
Hook: You deliver letters by folding paper planes and throwing them across a windy rooftop city where every gust is a gamble.
Core loop: In the first 30 seconds you fold your first plane, pick a letter from the pigeon post, and launch it over the chimneys toward a waving recipient.
Why replay: Each run re-deals the wind map, the recipients and one wind-law card, like rain making ink run or thermals rising only over chimneys, and your best plane design stays in the shared sky, where every rival plane that beats it teaches you a fold you can steal.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch + "\n", "utf8");
console.log(pitch);
