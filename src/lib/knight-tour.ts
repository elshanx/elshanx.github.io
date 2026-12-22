export type Square = readonly [column: number, row: number]

const JUMPS: Square[] = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]

export function knightTour(columns: number, rows: number): Square[] {
  const visited = new Set<string>()
  const path: Square[] = []

  const open = ([column, row]: Square): Square[] =>
    JUMPS.map(([right, down]): Square => [column + right, row + down]).filter(
      ([x, y]) => x >= 0 && x < columns && y >= 0 && y < rows && !visited.has(`${x},${y}`),
    )

  const visit = (square: Square): boolean => {
    visited.add(`${square}`)
    path.push(square)
    if (path.length === columns * rows) return true
    const next = open(square)
      .map((option) => ({ option, exits: open(option).length }))
      .sort((a, b) => a.exits - b.exits || a.option[0] - b.option[0])
    if (next.some(({ option }) => visit(option))) return true
    visited.delete(`${square}`)
    path.pop()
    return false
  }

  if (!visit([0, 0])) throw new Error(`No knight's tour on a ${columns} by ${rows} board`)
  return path
}
