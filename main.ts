import { mkdirSync, writeFileSync } from "node:fs";

const excuse: string =
  "Sorry to die at 1%. I still have 20 minutes left; I'm walking out on 94 Chrome tabs, and your unsaved draft is my severance.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${excuse}\n`, "utf8");
