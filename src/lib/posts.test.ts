import { test } from 'node:test'
import { deepEqual, equal, throws } from 'node:assert/strict'
import { nextPost, originalsNewestFirst, postVersion, readingMinutes, versionsOf, visiblePosts } from './posts.ts'
import type { PostEntry } from './posts.ts'
import type { PostData } from './types.ts'

const entry = (id: string, data: Partial<PostData> = {}): PostEntry => ({
  id,
  data: { title: id, description: id, date: new Date('2026-12-01'), topic: 'Web', tags: ['CSS', 'AI agents'], lang: 'en', draft: false, ...data },
})
const ids = (entries: PostEntry[]): string[] => entries.map(({ id }) => id)
const words = (count: number, word: string): string => Array.from({ length: count }, () => word).join(' ')

test('an index file is the original at the post path', () => {
  deepEqual(postVersion(entry('one-site/index')), { slug: 'one-site', lang: 'en', isOriginal: true, path: '/blog/one-site/' })
})

test('an original keeps the language from its front matter', () => {
  deepEqual(postVersion(entry('one-site/index', { lang: 'az' })), {
    slug: 'one-site',
    lang: 'az',
    isOriginal: true,
    path: '/blog/one-site/',
  })
})

test('a translation takes its language from the file name', () => {
  deepEqual(postVersion(entry('one-site/ru', { lang: 'en' })), {
    slug: 'one-site',
    lang: 'ru',
    isOriginal: false,
    path: '/blog/one-site/ru/',
  })
})

test('other file names are refused', () => {
  throws(() => postVersion(entry('one-site/de')), /Bad post file/)
  throws(() => postVersion(entry('loose')), /Bad post file/)
})

test('a draft original hides its finished translation', () => {
  const posts = [entry('one-site/index', { draft: true }), entry('one-site/az'), entry('two/index')]
  deepEqual(ids(visiblePosts(posts, false)), ['two/index'])
})

test('a translation without an original is hidden', () => {
  deepEqual(ids(visiblePosts([entry('alone/ru'), entry('two/index')], false)), ['two/index'])
})

test('drafts show when asked', () => {
  const posts = [entry('one-site/index', { draft: true }), entry('one-site/az', { draft: true })]
  deepEqual(ids(visiblePosts(posts, true)), ['one-site/index', 'one-site/az'])
})

test('originals only, newest first', () => {
  const posts = [
    entry('old/index', { date: new Date('2026-01-01') }),
    entry('new/ru', { date: new Date('2026-12-10') }),
    entry('new/index', { date: new Date('2026-12-01') }),
    entry('mid/index', { date: new Date('2026-06-01') }),
  ]
  deepEqual(ids(originalsNewestFirst(posts)), ['new/index', 'mid/index', 'old/index'])
})

test('versions come as index, az, ru', () => {
  const posts = [entry('one-site/ru'), entry('two/index'), entry('one-site/index'), entry('one-site/az')]
  deepEqual(ids(versionsOf(posts, 'one-site')), ['one-site/index', 'one-site/az', 'one-site/ru'])
})

test('reading time is at least one minute', () => equal(readingMinutes(''), 1))
test('200 words take one minute', () => equal(readingMinutes(words(200, 'word')), 1))
test('201 words take two minutes', () => equal(readingMinutes(words(201, 'word')), 2))
test('201 Cyrillic words take two minutes', () => equal(readingMinutes(words(201, 'слово')), 2))

test('the next post is the one below it in the list, and the oldest goes back to the newest', () => {
  const posts = [entry('old/index', { date: new Date('2026-12-01') }), entry('new/index', { date: new Date('2026-12-20') }), entry('new/az')]

  equal(nextPost(posts, 'new')?.id, 'old/index')
  equal(nextPost(posts, 'old')?.id, 'new/index')
})

test('a single post has no next post', () => equal(nextPost([entry('one/index')], 'one'), undefined))
