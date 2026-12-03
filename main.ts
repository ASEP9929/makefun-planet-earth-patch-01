import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Fixed a bug where the elevator arrived empty and left full; it now arrives full and leaves empty, which is considered progress.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
