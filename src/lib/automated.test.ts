import { equal } from 'node:assert/strict'
import { test } from 'node:test'
import { looksAutomated } from './automated.ts'

test('a page as tall as the whole screen looks automated', () => {
  equal(looksAutomated({ innerWidth: 1920, innerHeight: 1080, outerWidth: 1920, screenHeight: 1080 }), true)
  equal(looksAutomated({ innerWidth: 1920, innerHeight: 993, outerWidth: 1920, screenHeight: 600 }), true)
  equal(looksAutomated({ innerWidth: 390, innerHeight: 844, outerWidth: 0, screenHeight: 844 }), true)
})

test('normal laptop and phone windows do not', () => {
  equal(looksAutomated({ innerWidth: 1470, innerHeight: 801, outerWidth: 1470, screenHeight: 956 }), false)
  equal(looksAutomated({ innerWidth: 430, innerHeight: 742, outerWidth: 430, screenHeight: 932 }), false)
})

test('a phone held sideways does not', () => {
  equal(looksAutomated({ innerWidth: 844, innerHeight: 340, outerWidth: 844, screenHeight: 844 }), false)
})

test('a person who zooms out does not', () => {
  equal(looksAutomated({ innerWidth: 2940, innerHeight: 1602, outerWidth: 1470, screenHeight: 956 }), false)
})
