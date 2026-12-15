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
    href: 'https://www.manualterapiya.az/',
    display: 'manualterapiya.az',
    capture: { offset: 0, hide: ['a.whatsapp-icon'] },
  },
  {
    slug: 'time-academy',
    name: 'Time Academy',
    summary: 'English and IELTS courses, with real results of past students.',
    href: 'https://www.timeacademy.az/',
    display: 'timeacademy.az',
    capture: { offset: 0, hide: ['a.whatsapp-icon', 'main > header > div > div:last-child'] },
  },
]

export const alsoBuilt: AlsoBuilt[] = [
  { name: 'Diksiya Akademiyası', note: 'speech courses, diksiya.az', href: 'https://www.diksiya.az/', display: 'diksiya.az' },
  {
    name: 'FIRST LEGO League Azerbaijan',
    note: 'live in 2023, then moved to firstlegoleague.org',
    href: 'https://firstlegoleague.org/',
    display: 'firstlegoleague.org',
  },
]
