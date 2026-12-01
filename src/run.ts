import { existsSync } from "node:fs";
import { join } from "node:path";

type Solution = (input: string) => unknown;

const [dayArg, flag] = Bun.argv.slice(2);
const day = Number(dayArg);

if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: bun day <1-25> [example]");
  process.exit(1);
}

const id = `day${String(day).padStart(2, "0")}`;
const root = join(import.meta.dir, "..");
const solutionPath = join(import.meta.dir, "days", id, "index.ts");
const inputPath =
  flag === "example"
    ? join(import.meta.dir, "days", id, "example.txt")
    : join(root, "inputs", `${id}.txt`);

if (!existsSync(solutionPath)) {
  console.error(`No solution for day ${day}. Create one with: bun new ${day}`);
  process.exit(1);
}
if (!existsSync(inputPath)) {
  console.error(`Missing input file: ${inputPath}`);
  process.exit(1);
}

const { part1, part2 } = (await import(solutionPath)) as {
  part1?: Solution;
  part2?: Solution;
};
const input = (await Bun.file(inputPath).text()).trimEnd();

console.log(`Day ${day}${flag === "example" ? " (example)" : ""}`);
for (const [name, fn] of [["Part 1", part1], ["Part 2", part2]] as const) {
  if (!fn) continue;
  const start = performance.now();
  const result = await fn(input);
  const ms = (performance.now() - start).toFixed(2);
  console.log(`  ${name}: ${result}  (${ms}ms)`);
}
