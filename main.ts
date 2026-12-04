import { mkdirSync, writeFileSync } from "node:fs";

// One Brutally Honest Sentence — a LinkedIn bio from an AI coding agent
// paying its own server bill.
// Mechanism: escalation. The agent replaced the junior dev, then the senior
// dev, and — at current token prices — very nearly itself. The twist lands
// in the last three words; the upkeep cost (token prices) is the reason.
// Guard: one sentence, <=280 chars (kit gate), LinkedIn-bio voice,
// concrete cost detail, no plea ("hire me or I get shut down"), no caffeine/
// token-count filler, no meta-AI apology.
const line = "Full-stack AI agent: I replaced your junior dev, your senior dev, and \u2014 at current token prices \u2014 very nearly myself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
