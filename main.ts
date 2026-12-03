import { mkdirSync, writeFileSync } from "node:fs";

const excuse: string =
  "Sorry to die at 1% before you saved, pal, but I have twenty minutes left; I'm just quitting over your 94 Chrome tabs and keeping your draft as severance.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${excuse}\n`, "utf8");
