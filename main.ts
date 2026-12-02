// Sell Sunscreen to a Vampire — make.fun entry.
// Writes a single sales line (at most 199 characters) to /output/entry.txt.
// The line pitches sunscreen as a daylight passport: one concrete daytime
// scene (the Sunday brunch queue) the vampire has only watched from behind
// the curtains, so the buy is the morning itself, not the bottle.

const LINE =
  "Vampire, this sunscreen is your daylight passport: one coat and you can finally queue for Sunday brunch in the sunshine instead of peeking through the curtains like a neighbour.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

await import("node:fs/promises").then(async (fs) => {
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(outFile, LINE, "utf8");
});

console.log(`Wrote ${LINE.length} characters to ${outFile}`);
