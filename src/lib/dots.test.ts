import { test } from 'node:test'
import { deepEqual, notDeepEqual, ok } from 'node:assert/strict'
import { dotPattern } from './dots.ts'

test('the same seed always gives the same pattern', () => {
  deepEqual(dotPattern('PASHA Bank', 6, 10), dotPattern('PASHA Bank', 6, 10))
})

test('different seeds give different patterns', () => {
  notDeepEqual(dotPattern('PASHA Bank', 6, 10), dotPattern('AccessBank', 6, 10))
})

test('every dot sits inside the grid and is filled or a ring', () => {
  const dots = dotPattern('Zazmic', 6, 10)

  ok(dots.length > 0)
  for (const { col, row, kind } of dots) {
    ok(col >= 0 && col < 6 && row >= 0 && row < 10)
    ok(kind === 'fill' || kind === 'ring')
  }
})
