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
  const letters: string[] = input.trim().split("");

  let appearance = [0, 0, 0, 0, 0, 0];

  let remaining = 0;
  for (let letter of letters) {
    if (!isColor(letter)) continue;

    const instance = colors[letter];

    appearance[instance] = (appearance[instance] ?? 0) + 1;
    remaining++;
  }

  let position = 0;
  let count = 0;

  while (remaining > 0) {
    for (let distance = 6; distance >= 1; distance--) {
      const next = (position + distance) % 6;
      const left = appearance[next] ?? 0;

      if (left > 0) {
        appearance[next] = left - 1;
        count += distance;
        position = next;
        remaining--;
        break;
      }
    }
  }

  return count;
}
