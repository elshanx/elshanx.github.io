import { deepEqual, equal } from 'node:assert/strict'
import { test } from 'node:test'
import { hireAz } from '../data/hire/az.ts'
import { hireEn } from '../data/hire/en.ts'
import { site } from '../data/site.ts'
import { hireSchema } from './hire-schema.ts'

const origin = 'https://example.com'

test('every service is offered with its own address', () => {
  const schema = hireSchema(hireAz, 'az', site, origin)

  const { itemListElement } = schema.hasOfferCatalog as { itemListElement: { url: string }[] }
  equal(schema.url, `${origin}/hire/az/`)
  deepEqual(itemListElement.map(({ url }) => url), hireAz.offers.map(({ slug }) => `${origin}/hire/az/#${slug}`))
})

test('both languages offer the same services and link to each other', () => {
  const facts = ({ offers, steps, questions }: typeof hireEn) => ({ offers: offers.map(({ slug, image, link }) => [slug, image, link.href]), steps: steps.length, questions: questions.length })

  deepEqual(facts(hireAz), facts(hireEn))
  deepEqual([hireEn.other.path, hireAz.other.path], [hireAz.path, hireEn.path])
})
