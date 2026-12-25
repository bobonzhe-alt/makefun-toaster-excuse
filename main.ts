import { mkdirSync, writeFileSync } from "node:fs";

// Guilty toaster, first person: setting seven and the crumb tray grudge.
const line =
  "You set me to seven, never emptied my crumb tray, then acted surprised when I finally submitted my resignation in smoke.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Stdout still carries the line if /output is not writable.
}

console.log(line);
