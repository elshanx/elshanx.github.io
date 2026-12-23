import { equal } from 'node:assert/strict'
import { test } from 'node:test'
import { ownerChoice, withoutOwnerChoice } from './owner.ts'

test('?me marks the browser, ?me=no clears it, other addresses change nothing', () => {
  equal(ownerChoice('?me'), 'yes')
  equal(ownerChoice('?me=no'), 'no')
  equal(ownerChoice('?name=me'), undefined)
  equal(ownerChoice(''), undefined)
})

test('the mark leaves the address and the rest stays', () => {
  equal(withoutOwnerChoice('https://elshanx.github.io/?me'), 'https://elshanx.github.io/')
  equal(withoutOwnerChoice('https://elshanx.github.io/cv/?a=1&me=no#top'), 'https://elshanx.github.io/cv/?a=1#top')
})
