import { mkdirSync, writeFileSync } from "node:fs";

// The brutally honest "Restart Required to Install Updates" popup:
// 181 characters, one line. 40 unsaved tabs, a 2:47 a.m. draft named
// FINAL_final_v7, and a "Remind me later" button that is lying.
const ENTRY =
  "Restart required to install updates. Your 40 unsaved tabs and the 2:47 a.m. draft 'FINAL_final_v7' will not survive. [Remind me later] \u2014 there is no later, only this popup, forever.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
