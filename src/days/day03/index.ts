export function part1(input: string) {
  const grid = input
    .trim()
    .split("\n")
    .map((line) => Uint8Array.from(line, (cell) => (cell === "#" ? 1 : 0)));

  let count = 0;

  for (const [row, cells] of grid.entries()) {
    const treeCols: number[] = [];

    for (let col = 0; col < cells.length; col++) {
      if (cells[col] === 1) treeCols.push(col);
    }

    const maxGap = grid.length - 1 - row;

    for (const [leftIndex, leftCol] of treeCols.entries()) {
      for (
        let rightIndex = leftIndex + 1;
        rightIndex < treeCols.length;
        rightIndex++
      ) {
        const rightCol = treeCols[rightIndex];
        if (rightCol === undefined) break;

        const gap = rightCol - leftCol;
        if (gap > maxGap) break;

        const bottom = grid[row + gap];
        if (bottom?.[leftCol] === 1 && bottom[rightCol] === 1) {
          count++;
        }
      }
    }
  }

  return count;
}

export function part2(input: string) {
  const grid = input
    .trim()
    .split("\n")
    .map((line) => Uint8Array.from(line, (cell) => (cell === "#" ? 1 : 0)));

  const trees: { row: number; col: number }[] = [];

  for (const [row, cells] of grid.entries()) {
    for (let col = 0; col < cells.length; col++) {
      if (cells[col] === 1) trees.push({ row, col });
    }
  }

  let count = 0;

  for (const [index, start] of trees.entries()) {
    for (let nextIndex = index + 1; nextIndex < trees.length; nextIndex++) {
      const next = trees[nextIndex];
      if (next === undefined) break;

      const rowOffset = next.row - start.row;
      const colOffset = next.col - start.col;

      if (rowOffset > start.col || next.row === grid.length - 1) break;
      if (colOffset <= 0 || next.row + colOffset >= grid.length) continue;

      if (
        grid[start.row + colOffset]?.[start.col - rowOffset] === 1 &&
        grid[next.row + colOffset]?.[next.col - rowOffset] === 1
      ) {
        count++;
      }
    }
  }

  return count;
}
