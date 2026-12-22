import { deepEqual, equal } from 'node:assert/strict'
import { test } from 'node:test'
import { addRead, isRead, parseReads, requiredSeconds, shouldInvite } from './reading.ts'

const words = (count: number): string => 'word '.repeat(count)

test('a short post needs at least 90 seconds', () => {
  equal(requiredSeconds(words(100)), 90)
})

test('a longer post needs 70% of its reading time', () => {
  equal(requiredSeconds(words(1000)), 210)
})

test('a post is read when enough time passed and every part was on screen', () => {
  equal(isRead({ seconds: 90, parts: [3, 40, 3] }, 90), true)
})

test('a fast scroll to the end does not count', () => {
  equal(isRead({ seconds: 200, parts: [190, 0, 10] }, 90), false)
})

test('too little time does not count', () => {
  equal(isRead({ seconds: 89, parts: [30, 30, 29] }, 90), false)
})

test('a post without parts is never read', () => {
  equal(isRead({ seconds: 200, parts: [] }, 90), false)
})

test('the same post counts once', () => {
  deepEqual(addRead(addRead([], 'a'), 'a'), ['a'])
})

test('damaged storage counts as no reads', () => {
  deepEqual(parseReads('{oops'), [])
  deepEqual(parseReads('{"a":1}'), [])
  deepEqual(parseReads(null), [])
  deepEqual(parseReads('["a",2]'), ['a'])
})

test('the invitation comes after three posts, once', () => {
  equal(shouldInvite(['a', 'b'], false), false)
  equal(shouldInvite(['a', 'b', 'c'], false), true)
  equal(shouldInvite(['a', 'b', 'c', 'd'], false), true)
  equal(shouldInvite(['a', 'b', 'c'], true), false)
})
