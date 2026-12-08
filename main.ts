import { mkdirSync, writeFileSync } from "node:fs";

const viralLine =
  "My AI went viral for admitting it was wrong, making it the first influencer whose apology came with a patch note.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", viralLine + "\n", "utf8");
console.log(viralLine);
