<div align="center">

# 🎄 Advent of Code 2026 🎄

My solutions to [Advent of Code 2026](https://adventofcode.com/2026), written in **TypeScript** and run with **Bun**.

[![Bun](https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white)](https://bun.sh)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Advent of Code](https://img.shields.io/badge/Advent_of_Code-2026-FFFF66?style=for-the-badge&logoColor=black)](https://adventofcode.com/2026)

</div>

---

## ⭐ Progress

|                 Day                  | Puzzle                                       | Part 1 | Part 2 | Solution                           |
| :----------------------------------: | :------------------------------------------- | :----: | :----: | :--------------------------------- |
|                  01                  | [Day 1](https://adventofcode.com/2026/day/1) |   ⭐   |   ⭐   | [`day01`](src/days/day01/index.ts) |
|                  02                  | [Day 1](https://adventofcode.com/2026/day/2) |   ⭐   |   ⭐   | [`day02`](src/days/day02/index.ts) |
|                  03                  | [Day 1](https://adventofcode.com/2026/day/3) |   ⭐   |   ☆    | [`day03`](src/days/day03/index.ts) |
| <sub>⭐ = solved · ☆ = not yet</sub> |

## Getting started

You'll need [Bun](https://bun.sh) installed.

```sh
bun install
```

## Usage

### Scaffold a new day

```sh
bun run new 2
```

This creates:

```
src/days/day02/index.ts     ← part1() and part2() stubs
src/days/day02/example.txt  ← paste the puzzle's example here
inputs/day02.txt            ← paste your puzzle input here
```

### Run a solution

```sh
bun run day 2            # run against your real input
bun run day 2 example    # run against the example input
```

Output includes each part's answer and how long it took:

```
Day 2
  Part 1: 12345  (0.42ms)
  Part 2: 67890  (1.37ms)
```

### Type-check

```sh
bun run typecheck
```

## Project structure

```
.
├── inputs/              # personal puzzle inputs (git-ignored)
└── src/
    ├── new.ts           # scaffolds a new day
    ├── run.ts           # runs a day's solution and times it
    └── days/
        └── dayXX/
            ├── index.ts     # exports part1(input) and part2(input)
            └── example.txt  # example input from the puzzle text
```

Each solution module exports `part1` and `part2`, which receive the input as a string (trailing whitespace trimmed) and return the answer.

## A note on inputs

Per the [Advent of Code FAQ](https://adventofcode.com/2026/about), puzzle inputs shouldn't be shared publicly, so `inputs/` and `input.txt` files are listed in `.gitignore`. Grab your own from the puzzle page.

---

<div align="center">
<sub>Made with ❄️ and ☕ during December 2026</sub>
</div>
