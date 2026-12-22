import { equal } from 'node:assert/strict'
import { test } from 'node:test'
import { isIndexable, modifiedTime } from './built-page.ts'

test('a noindex page stays out of the sitemap', () => {
  equal(isIndexable('<meta name="robots" content="noindex, follow">'), false)
  equal(isIndexable('<meta name="robots" content="index, follow, max-image-preview:large">'), true)
})

test('the modified time comes from the page', () => {
  equal(modifiedTime('<meta property="article:modified_time" content="2026-12-22T00:00:00.000Z">'), '2026-12-22T00:00:00.000Z')
  equal(modifiedTime('<title>No date</title>'), undefined)
})
