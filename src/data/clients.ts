import type { ClientSite } from '../lib/types.ts'

export const clients: ClientSite[] = [
  {
    slug: 'dayaq',
    name: 'DAYAQ',
    summary: 'Home care in Baku. A site and admin panel in Azerbaijani, Russian and English.',
    href: 'https://www.dayag.az/',
    display: 'dayag.az',
    caseStudy: 'dayaq',
    capture: { offset: 0, hide: ['div.fixed.bottom-0.z-40'] },
  },
  {
    slug: 'time-academy',
    name: 'Time Academy',
    summary: 'English and IELTS courses, with real results of past students.',
    href: 'https://www.timeacademy.az/',
    display: 'timeacademy.az',
    capture: { offset: 0, hide: ['a.whatsapp-icon', 'main > header > div > div:last-child'] },
  },
  {
    slug: 'diksiya',
    name: 'Diksiya Akademiyası',
    summary: 'Speech and diction courses. Students pick a course and buy it on the site.',
    href: 'https://www.diksiya.az/',
    display: 'diksiya.az',
    capture: { offset: 0, hide: [] },
  },
  {
    slug: 'winechain',
    name: 'WineChain',
    summary: 'A wine NFT marketplace I built at Zazmic, where wineries sold bottles straight to collectors. It is no longer online.',
    href: 'https://zazmic.com/',
    display: 'zazmic.com',
  },
  {
    slug: 'fll',
    name: 'FIRST LEGO League Azerbaijan',
    summary: 'The national robotics league site, live for the 2023 season. The league now uses firstlegoleague.org.',
    href: 'https://firstlegoleague.org/',
    display: 'firstlegoleague.org',
  },
  {
    slug: 'manual-terapiya',
    name: 'Manual Terapiya',
    summary: 'A manual therapy center. Patients write to it on WhatsApp in one tap.',
    href: 'https://www.manualterapiya.az/',
    display: 'manualterapiya.az',
    capture: { offset: 0, hide: ['a.whatsapp-icon'] },
  },
]
