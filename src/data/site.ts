import type { Site } from '../lib/types.ts'

const email = 'elshan.alkhabaz@icloud.com'
const linkedIn = 'https://www.linkedin.com/in/elshanx/'

export const site: Site = {
  handle: 'elshanx',
  fullName: 'Elshan Alkhabaz',
  role: 'Front-end engineer',
  intro: 'Front-end engineer in Baku. I build fast websites and web apps for businesses, and payment software for banks.',
  city: 'Baku',
  country: 'Azerbaijan',
  timeZone: 'Asia/Baku',
  utcOffsetLabel: 'GMT+4',
  employer: 'PASHA Bank',
  employerRole: 'Software engineer',
  availability: 'Open to freelance projects',
  email,
  phone: { display: '+994 51 798 67 71', digits: '994517986771' },
  callHours: { from: 10, to: 20 },
  links: [
    { label: 'Email', href: `mailto:${email}`, display: email },
    { label: 'GitHub', href: 'https://github.com/elshanx', display: '@elshanx' },
    { label: 'LinkedIn', href: linkedIn, display: 'in/elshanx' },
    { label: 'Telegram', href: 'https://t.me/elshanx', display: '@elshanx' },
  ],
  recommendationsUrl: linkedIn,
}
