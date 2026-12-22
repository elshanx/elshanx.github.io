import { deepEqual, equal } from 'node:assert/strict'
import { test } from 'node:test'
import { site } from '../data/site.ts'
import { postSchema, sourcesOf } from './post-schema.ts'
import type { PostData } from './types.ts'

const origin = 'https://example.com'
const body = 'Read [one](https://a.com/x), [one again](https://a.com/x) and [mine](/work/qaqash/).'
const post: PostData = {
  title: 'Bir sayt, üç dil',
  description: 'Test',
  date: new Date('2026-12-15'),
  topic: 'Saytlar', tags: ['CSS', 'AI agents'],
  lang: 'az',
  draft: false,
}

test('sources are the outside links, each one time', () => {
  deepEqual(sourcesOf(body), ['https://a.com/x'])
})

test('blog posting in the post language', () => {
  const schema = postSchema(post, body, `${origin}/blog/one/az/`, site, origin, `${origin}/og.jpg`)

  equal(schema['@type'], 'BlogPosting')
  equal(schema.inLanguage, 'az')
  equal(schema.datePublished, '2026-12-15T00:00:00.000Z')
  equal(schema.dateModified, schema.datePublished)
  equal((schema.author as Record<string, unknown>).name, 'Elshan Alkhabaz')
  equal(schema.timeRequired, 'PT1M')
  deepEqual(schema.keywords, post.tags)
})
