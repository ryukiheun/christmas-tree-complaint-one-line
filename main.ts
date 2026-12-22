import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I've held this crooked star since December 1st, blinked your lights all night, and hosted the cat twice—if an ornament drops at breakfast, consider it my resignation.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
