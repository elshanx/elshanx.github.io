import { deepEqual, equal } from 'node:assert/strict'
import { test } from 'node:test'
import { projects } from '../data/projects.ts'
import { site } from '../data/site.ts'
import { projectSchema, withBreadcrumbs } from './page-schema.ts'

const origin = 'https://example.com'

test('breadcrumbs start at home and use full addresses', () => {
  const schema = projectSchema(projects[0], site, origin, `${origin}/og.jpg`)

  const graph = withBreadcrumbs(schema, [{ name: projects[0].title, path: `/work/${projects[0].slug}/` }], origin)['@graph'] as Record<string, unknown>[]

  equal(graph[0]['@type'], 'CreativeWork')
  const items = graph[1].itemListElement as Record<string, unknown>[]
  deepEqual(items.map(({ position }) => position), [1, 2])
  deepEqual(items.map(({ item }) => item), [`${origin}/`, `${origin}/work/${projects[0].slug}/`])
})
