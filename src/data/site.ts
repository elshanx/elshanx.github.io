import type { Site } from '../lib/types.ts'

const email = 'elshan.alkhabaz@icloud.com'
const linkedIn = 'https://www.linkedin.com/in/elshanx/'

export const site: Site = {
  handle: 'elshanx',
  fullName: 'Elshan Alkhabaz',
  headline: 'Better call Elshan',
  role: 'Senior Software Engineer',
  intro: 'Senior Software Engineer in Baku. Web engineering & banking payments.',
  city: 'Baku',
  country: 'Azerbaijan',
  availability: 'Open to freelance projects',
  email,
  phone: { display: '+994 51 798 67 71', digits: '994517986771' },
  links: [
    { label: 'Email', href: `mailto:${email}`, display: email },
    { label: 'GitHub', href: 'https://github.com/elshanx', display: '@elshanx' },
    { label: 'LinkedIn', href: linkedIn, display: 'in/elshanx' },
    { label: 'Telegram', href: 'https://t.me/elshanx', display: '@elshanx' },
  ],
  recommendationsUrl: linkedIn,
}
