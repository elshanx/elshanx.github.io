import { test } from 'node:test'
import { deepEqual, doesNotMatch, equal, ok } from 'node:assert/strict'
import { clients } from './clients.ts'
import { cvSummary, jobs } from './experience.ts'
import { projects, tools } from './projects.ts'
import { services } from './services.ts'
import { site } from './site.ts'
import { testimonials } from './testimonials.ts'

test('phone and contact facts', () => {
  equal(site.phone.digits, '994517986771')
  equal(site.phone.display, '+994 51 798 67 71')
  equal(site.fullName, 'Elshan Alkhabaz')
  equal(site.email, 'elshan.alkhabaz@icloud.com')
})

test('site links are email, GitHub, LinkedIn, Telegram in that order', () => {
  deepEqual(site.links.map(({ label }) => label), ['Email', 'GitHub', 'LinkedIn', 'Telegram'])
  equal(site.links[3].href, 'https://t.me/elshanx')
})

test('no retired name, city or link anywhere in the data', () => {
  const all = JSON.stringify({ site, clients, jobs, cvSummary, services, testimonials, projects, tools })
  doesNotMatch(all, /Akbarov|Tbilisi|gmail|fll\.az|dayaq\.vercel\.app/)
})

test('client sites in grid order, DAYAQ on dayag.az', () => {
  deepEqual(clients.map(({ slug }) => slug), ['dayaq', 'time-academy', 'diksiya', 'winechain', 'fll', 'manual-terapiya'])
  equal(clients[0].href, 'https://www.dayag.az/')
})

test('four jobs, newest first, each with CV highlights', () => {
  deepEqual(jobs.map(({ company }) => company), ['PASHA Bank', 'AccessBank', 'Zazmic', 'Baku Creative Projects'])
  ok(jobs.every(({ highlights }) => highlights.length > 0))
})

test('two recommendations of three paragraphs, each pull quote taken from the text', () => {
  deepEqual(testimonials.map(({ name }) => name), ['Orkhan Huseynli', 'Galib Huseynzade'])
  ok(testimonials.every(({ paragraphs }) => paragraphs.length === 3))
  ok(testimonials.every(({ pull, paragraphs }) => paragraphs.some((paragraph) => paragraph.includes(pull))))
})

test('every service names a company from the experience list', () => {
  const companies = jobs.map(({ company }) => company)
  ok(services.every(({ company }) => companies.includes(company)))
})

test('case studies keep their order, only qaqash is in progress, DAYAQ links dayag.az', () => {
  deepEqual(projects.map(({ slug }) => slug), ['dayaq', 'frontpage', 'qaqash'])
  deepEqual(projects.filter(({ inProgress }) => inProgress).map(({ slug }) => slug), ['qaqash'])
  equal(projects[0].links[0].href, 'https://www.dayag.az/')
})
