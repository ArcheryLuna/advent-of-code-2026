export function part1(input: string) {
  const lines = input
    .trim()
    .split("\n")
    .map((l) => l.trim());

  let appeared = new Map<string, number>();

  for (let line of lines) {
    appeared.set(line, (appeared.get(line) ?? 0) + 1);
  }

  const threeLargest = [...appeared.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const id: Number[] = threeLargest.map(([id]) => Number(id));

  const result = id[0] * id[1] * id[2];

  return result;
}

export function part2(input: string) {
  return undefined;
}
