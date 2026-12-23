import { deepEqual, equal } from 'node:assert/strict'
import { test } from 'node:test'
import { blend, loadOrder, nearest } from './frames.ts'

test('loads every eighth frame first, then the rest, each once', () => {
  const order = loadOrder(18)

  deepEqual(order.slice(0, 3), [0, 8, 16])
  deepEqual([...order].sort((a, b) => a - b), [...Array(18).keys()])
})

test('picks the loaded frame closest to the wanted one', () => {
  equal(nearest([0, 8, 16], 11), 8)
  equal(nearest([0, 8, 16], 13), 16)
})

test('has no frame before anything loads', () => {
  equal(nearest([], 5), undefined)
})

test('blends the two pictures around the playhead', () => {
  deepEqual(blend([4, 5], 4.25), [0.75, 0.25])
  deepEqual(blend([6, 5], 5.25), [0.25, 0.75])
})

test('shows one picture alone when the playhead passed both or only one is ready', () => {
  deepEqual(blend([4, 5], 9), [0, 1])
  deepEqual(blend([4, undefined], 5), [1, 0])
  deepEqual(blend([undefined, 5], 4), [0, 1])
})
