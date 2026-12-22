import { deepEqual, equal } from 'node:assert/strict'
import { test } from 'node:test'
import { filledAt, stopX, traceLine } from './trace.ts'
import type { TraceShape } from './trace.ts'

const shape: TraceShape = { width: 1000, startY: 100, endY: 900, lanes: [100, 200], stops: [200, 400, 600] }

test('the line enters on the left, changes lane between stops and leaves on the right', () => {
  deepEqual(traceLine(shape, 0), [[0, 100], [100, 100], [100, 500], [200, 500], [200, 900], [1000, 900]])
})

test('each stop sits on the line', () => {
  deepEqual([0, 1, 2].map((stop) => stopX(shape, stop)), [100, 100, 200])
})

test('the line is empty above the start, part full on the way and full at the end', () => {
  const line = traceLine(shape, 0)

  equal(filledAt(line, 50), 0)
  equal(filledAt(line, 300), 300 / 1800)
  equal(filledAt(line, 900), 1)
})
