type Color = "r" | "o" | "y" | "g" | "b" | "v";

let colors: Record<Color, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

function isColor(c: string): c is Color {
  return c in colors;
}

export function part1(input: string) {
  const letters: string[] = input.trim().split("");

  let position = 0;
  let count = 0;

  for (let letter of letters) {
    if (!isColor(letter)) continue;

    let target = colors[letter];
    let distance = target - position;

    if (distance === 0) {
      distance = 6;
    }

    if (distance < 0) {
      distance = distance + 6;
    }

    count += distance;
    position = target;

    // console.log({ letter, position, target, distance, count });
  }

  return count;
}

export function part2(input: string) {
  return undefined;
}
