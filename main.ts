import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, under the 199-character limit — no trailing newline,
// so /output/entry.txt holds exactly the line and nothing else.
const line =
  "Traffic was fine, my car was fine — but my GPS developed a sudden fear of commitment and rerouted me through three counties and an existential crisis.";

if (line.length > 199) {
  throw new Error(`line is ${line.length} chars, over the 199 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`${line.length} chars: ${line}`);
