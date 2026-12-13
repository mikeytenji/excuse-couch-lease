import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const line =
  "Sorry — I helped a stranger carry a couch up three flights and somehow left co-owning the couch, his lease, and a mother who calls me son.";

if (line.length < 1 || line.length > 200) {
  throw new Error("line length out of gate range");
}
for (const ch of line) {
  const n = ch.codePointAt(0) as number;
  if (n < 32 || n === 127) {
    throw new Error("control character in line");
  }
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const rawOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputDir = isAbsolute(rawOut) ? rawOut : resolve(join(botDir, rawOut));

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + String.fromCharCode(10), "utf8");
console.log(line.length);
