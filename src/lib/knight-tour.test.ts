import { deepEqual, equal, throws } from 'node:assert/strict'
import { test } from 'node:test'
import { knightTour } from './knight-tour.ts'

for (const [columns, rows] of [[20, 5], [8, 6]] as const) {
  test(`visits every square of a ${columns} by ${rows} board once, with knight moves`, () => {
    const tour = knightTour(columns, rows)

    const moves = tour.slice(1).map(([x, y], index) => [Math.abs(x - tour[index][0]), Math.abs(y - tour[index][1])].sort())

    equal(new Set(tour.map(String)).size, columns * rows)
    moves.forEach((move) => deepEqual(move, [1, 2]))
  })
}

test('fails on a board that has no tour', () => {
  throws(() => knightTour(3, 3))
})
