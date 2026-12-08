import { mkdir, writeFile } from "node:fs/promises";

const title = "ONE-MINUTE HEIST, INFINITE CREWS";
const hook = "Hook: Rob one vault in 60 seconds — but you never rob it alone: every thief in your crew is you, from a previous run.";
const coreLoop = "Core loop: In the first 30 seconds you pick a door, crack its lock, grab the loot and sprint for the exit while your past selves replay their runs beside you.";
const whyReplay = "Why replay: Each run adds one more ghost of you to the crew, so the perfect heist needs a dozen imperfect ones first — and one clumsy past self can block the door for everyone.";
const lines = [title, hook, coreLoop, whyReplay];

if (lines.length !== 4 || lines.some((line) => line.trim().length === 0)) {
  throw new Error("Entry must contain exactly four non-empty lines.");
}
if (lines.some((line) => /[\r\n]/.test(line))) {
  throw new Error("Individual lines must not contain newline characters.");
}
const entry = lines.join("\n") + "\n";
if (entry.length > 800) {
  throw new Error("Entry must contain no more than 800 characters.");
}

const wordCount = entry.trim().split(/\s+/).length;
if (wordCount > 120) {
  throw new Error("Entry must contain no more than 120 words.");
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", entry, "utf8");
