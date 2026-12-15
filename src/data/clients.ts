import type { AlsoBuilt, ClientSite } from '../lib/types.ts'

export const clients: ClientSite[] = [
  {
    slug: 'dayaq',
    name: 'DAYAQ',
    summary: 'Home care in Baku. A site and admin panel in Azerbaijani, Russian and English.',
    href: 'https://www.dayag.az/',
    display: 'dayag.az',
    caseStudy: 'dayaq',
    capture: { offset: 0, hide: [] },
  },
  {
    slug: 'manual-terapiya',
    name: 'Manual Terapiya',
    summary: 'A manual therapy center. Patients write to it on WhatsApp in one tap.',
    href: 'https://manualterapiya.az/',
    display: 'manualterapiya.az',
    capture: { offset: 0, hide: [] },
  },
  {
    slug: 'time-academy',
    name: 'Time Academy',
    summary: 'English and IELTS courses, with real results of past students.',
    href: 'https://timeacademy.az/',
    display: 'timeacademy.az',
    capture: { offset: 0, hide: [] },
  },
]

export const alsoBuilt: AlsoBuilt[] = [
  { name: 'Diksiya Akademiyası', note: 'speech courses', href: 'https://diksiya.az/', display: 'diksiya.az' },
  {
    name: 'FIRST LEGO League Azerbaijan',
    note: 'live in 2023, then moved to firstlegoleague.org',
    href: 'https://www.firstlegoleague.org/',
    display: 'firstlegoleague.org',
  },
]
