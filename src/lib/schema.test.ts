import { test } from 'node:test'
import { deepEqual, equal, ok } from 'node:assert/strict'
import { site } from '../data/site.ts'
import { homeSchema, jsonLd } from './schema.ts'

type Node = Record<string, unknown>

const origin = 'https://example.com'
const graph = (): Node[] => homeSchema(site, origin, `${origin}/og.jpg`, ['React'])['@graph'] as Node[]
const byType = (type: string): Node | undefined => graph().find((node) => node['@type'] === type)

test('json-ld cannot close its script tag', () => {
  const headline = '</script><script>alert(1)</script>'
  const out = jsonLd({ headline })
  ok(!out.includes('</script>'))
  ok(out.includes('\\u003c/script>'))
  equal(JSON.parse(out).headline, headline)
})

test('person on the home page', () => {
  const person = byType('Person')
  equal(person?.telephone, '+994517986771')
  equal(person?.email, 'elshan.alkhabaz@icloud.com')
  equal(person?.jobTitle, 'Senior Software Engineer')
  deepEqual(person?.address, { '@type': 'PostalAddress', addressLocality: 'Baku', addressCountry: 'AZ' })
  const sameAs = person?.sameAs as string[]
  ok(sameAs.includes('https://github.com/elshanx'))
  ok(sameAs.includes('https://www.linkedin.com/in/elshanx/'))
})

test('professional service on the home page', () => {
  const service = byType('ProfessionalService')
  equal(service?.telephone, '+994517986771')
  deepEqual(service?.areaServed, ['Azerbaijan', 'Worldwide'])
})
