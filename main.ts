// Entry runner for the make.fun bounty "The agent builds a game from one prompt".
//
// The real entry is the X post linked in POST.json: a short video of an AI
// coding agent building a Breakout game from a single prompt and then playing
// the finished game live. This program's only job is to hand that link to the
// grader by copying POST.json into the output directory.
//
// Paths come from the environment when present so the same file works both in
// the sealed grader (defaults: /bot and /output) and in a local dry run.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POST.json"), join(outputDir, "POST.json"));
  console.log("POST.json copied to the output directory.");
} catch (error) {
  console.error("Could not copy POST.json:", error);
  process.exit(1);
}
