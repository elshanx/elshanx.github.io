import { ok } from 'node:assert/strict'
import { test } from 'node:test'
import { projection, warp } from './board-camera.ts'
import type { Matrix } from './board-camera.ts'

const apply = (matrix: Matrix, [x, y]: [number, number]): [number, number] => {
  const [u, v, w] = matrix.map((row) => row[0] * x + row[1] * y + row[2])
  return [u / w, v / w]
}

const near = (a: [number, number], b: [number, number]): boolean => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-6

test('keeps a picture still at its own moment', () => {
  ok(near(apply(warp(0.4, 0.4, 1440, 960), [300, 700]), [300, 700]))
})

test('moves a board corner to where the camera sees it later', () => {
  const corner: [number, number] = [-7.2, 4.8]
  const before = apply(projection(0.3, 1440, 960), corner)
  const after = apply(projection(0.35, 1440, 960), corner)

  ok(!near(before, after))
  ok(near(apply(warp(0.3, 0.35, 1440, 960), before), after))
})

test('sees the board upright from above at the end', () => {
  const [left, top] = apply(projection(1, 1440, 960), [-7.2, 4.8])

  ok(left > 0 && left < 200)
  ok(top > 0 && top < 200)
})
