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

  const id: number[] = threeLargest.map(([id]) => Number(id));

  const result = id.reduce((product, n) => product * n, 1);

  return result;
}

export function part2(input: string) {
  const lines = input
    .trim()
    .split("\n")
    .map((l) => l.trim());

  let appeared = new Map<string, number>();

  for (let line of lines) {
    appeared.set(line, (appeared.get(line) ?? 0) + 1);
  }

  const threeSmallest = [...appeared.entries()]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3);

  const id: number[] = threeSmallest.map(([id]) => Number(id));

  const result = id.reduce((product, n) => product * n, 1);

  return result;
}
