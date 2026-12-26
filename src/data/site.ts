import type { Site } from '../lib/types.ts'

const email = 'elshan.alkhabaz@icloud.com'
const linkedIn = 'https://www.linkedin.com/in/elshanx/'

export const site: Site = {
  handle: 'elshanx',
  fullName: 'Elshan Alkhabaz',
  headline: 'Better call Elshan',
  blogTitle: 'Better read Elshan',
  role: 'Senior Software Engineer',
  intro: 'Senior Software Engineer in Baku. Web engineering & banking payments.',
  bio: 'Elshan Alkhabaz is a senior software engineer in Baku, Azerbaijan, with six years of front-end experience, five of them in banking. At PASHA Bank he led the front end of the onboarding app for business clients and built the React component library that 20+ engineers use.',
  city: 'Baku',
  country: 'Azerbaijan',
  email,
  booking: 'https://cal.com/elshanx/20min',
  phone: { display: '+994 51 798 67 71', digits: '994517986771' },
  links: [
    { label: 'Email', href: `mailto:${email}`, display: email },
    { label: 'GitHub', href: 'https://github.com/elshanx', display: '@elshanx' },
    { label: 'LinkedIn', href: linkedIn, display: 'in/elshanx' },
    { label: 'Telegram', href: 'https://t.me/elshanx', display: '@elshanx' },
  ],
  recommendationsUrl: linkedIn,
}
