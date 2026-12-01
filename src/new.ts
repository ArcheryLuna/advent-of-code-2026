import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const day = Number(Bun.argv[2]);

if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: bun new <1-25>");
  process.exit(1);
}

const id = `day${String(day).padStart(2, "0")}`;
const dir = join(import.meta.dir, "days", id);
const inputPath = join(import.meta.dir, "..", "inputs", `${id}.txt`);

if (existsSync(dir)) {
  console.error(`${dir} already exists`);
  process.exit(1);
}

mkdirSync(dir, { recursive: true });
await Bun.write(
  join(dir, "index.ts"),
  `export function part1(input: string) {
  const lines = input.split("\\n");
  return lines.length;
}

export function part2(input: string) {
  return undefined;
}
`,
);
await Bun.write(join(dir, "example.txt"), "");
if (!existsSync(inputPath)) await Bun.write(inputPath, "");

console.log(`Created src/days/${id}/index.ts, src/days/${id}/example.txt and inputs/${id}.txt`);
