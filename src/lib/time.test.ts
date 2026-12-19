import { test } from 'node:test'
import { equal } from 'node:assert/strict'
import { formatDate } from './time.ts'

test('formats a date in British English', () => {
  equal(formatDate(new Date('2026-12-07')), '7 December 2026')
})
