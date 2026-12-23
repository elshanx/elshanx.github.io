import { deepEqual } from 'node:assert/strict'
import { test } from 'node:test'
import { rollDigits } from './roll.ts'

test('the first digit rolls up from zero', () => {
  deepEqual(rollDigits(3, ''), [{ char: '3', before: '0\n1\n2' }])
})

test('later digits take a full turn before they stop', () => {
  const [, ones] = rollDigits(30, '')

  deepEqual(ones, { char: '0', before: '0\n1\n2\n3\n4\n5\n6\n7\n8\n9' })
})

test('the suffix comes last with nothing before it', () => {
  deepEqual(rollDigits(5, '+').at(-1), { char: '+', before: '' })
})
