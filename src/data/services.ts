import type { Service } from '../lib/types.ts'

export const services: Service[] = [
  {
    name: 'Micro frontends and architecture',
    note: 'Module Federation · 80+ repos',
    detail: 'I moved monolithic bank apps to micro frontends: 2 host apps and 75+ remotes that share dependencies without version conflicts.',
  },
  {
    name: 'Design systems and UI libraries',
    note: 'React, Storybook · 20+ developers',
    detail: 'I architected a typed component library, documented in Storybook, that every front-end developer on the platform builds with.',
  },
  {
    name: 'Complex web apps',
    note: 'Angular, React · 30+ modules',
    detail: 'Payment monitoring, compliance reports with rules-based validation and multi-step onboarding, used daily by thousands of bank employees.',
  },
  {
    name: 'Performance and testing',
    note: 'Jest, Testing Library · 80%+ coverage',
    detail: 'Unit and integration tests in every repo, code review and team standards, and fixes for what makes a site slow or hard to find on Google.',
  },
]
