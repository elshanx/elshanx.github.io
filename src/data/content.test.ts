import { test } from 'node:test'
import { deepEqual, doesNotMatch, equal, ok } from 'node:assert/strict'
import { alsoBuilt, clients } from './clients.ts'
import { cvSummary, jobs } from './experience.ts'
import { moreWork, projects } from './projects.ts'
import { services } from './services.ts'
import { site } from './site.ts'
import { testimonials } from './testimonials.ts'

test('phone and contact facts', () => {
  equal(site.phone.digits, '994517986771')
  equal(site.phone.display, '+994 51 798 67 71')
  equal(site.fullName, 'Elshan Alkhabaz')
  equal(site.email, 'elshan.alkhabaz@icloud.com')
  deepEqual(site.callHours, { from: 10, to: 20 })
})

test('site links are email, GitHub, LinkedIn, Telegram in that order', () => {
  deepEqual(site.links.map(({ label }) => label), ['Email', 'GitHub', 'LinkedIn', 'Telegram'])
  equal(site.links[3].href, 'https://t.me/elshanx')
})

test('no retired name, city or link anywhere in the data', () => {
  const all = JSON.stringify({ site, clients, alsoBuilt, jobs, cvSummary, services, testimonials, projects, moreWork })
  doesNotMatch(all, /Akbarov|Tbilisi|gmail|fll\.az|dayaq\.vercel\.app/)
})

test('client sites in laptop order, DAYAQ on dayag.az', () => {
  deepEqual(clients.map(({ slug }) => slug), ['dayaq', 'manual-terapiya', 'time-academy'])
  equal(clients[0].href, 'https://www.dayag.az/')
})

test('four jobs, newest first, each with CV highlights', () => {
  deepEqual(jobs.map(({ company }) => company), ['PASHA Bank', 'AccessBank', 'Zazmic', 'Baku Creative Projects'])
  ok(jobs.every(({ highlights }) => highlights.length > 0))
})

test('two recommendations of three paragraphs, the pull quote taken from the text', () => {
  deepEqual(testimonials.map(({ name }) => name), ['Orkhan Huseynli', 'Galib Huseynzade'])
  ok(testimonials.every(({ paragraphs }) => paragraphs.length === 3))
  ok(testimonials[0].paragraphs[0].includes(testimonials[0].pull ?? 'missing'))
})

test('four services, each with a sentence', () => {
  equal(services.length, 4)
  ok(services.every(({ detail }) => detail.length > 20))
})

test('case studies keep their order, only qaqash is in progress, DAYAQ links dayag.az', () => {
  deepEqual(projects.map(({ slug }) => slug), ['dayaq', 'frontpage', 'qaqash'])
  deepEqual(projects.filter(({ inProgress }) => inProgress).map(({ slug }) => slug), ['qaqash'])
  equal(projects[0].links[0].href, 'https://www.dayag.az/')
})
