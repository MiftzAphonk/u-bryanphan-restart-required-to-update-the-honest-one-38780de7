import { mkdirSync, writeFileSync } from "node:fs";

// The brutally honest "Restart Required to Install Updates" popup:
// 170 characters, one line. 40 unsaved tabs, a 2:47 a.m. draft named
// FINAL_final_v7, and a "Remind me later" button that is lying —
// the countdown is already running.
const ENTRY =
  "Restart required to install updates. Your 40 unsaved tabs and the 2:47 a.m. draft 'FINAL_final_v7' will not survive. [Remind me later] \u2014 it won't. Restarting in 10\u2026 9\u2026 8\u2026";

// The gate: the entry must be a single line of 1–199 characters.
// Enforce it here so a bad line fails loudly instead of shipping.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
