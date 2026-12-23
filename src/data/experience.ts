import type { CvEntry, Job } from '../lib/types.ts'

export const cvHeadline = 'Senior Software Engineer · Banking & Payments · React, Next.js, Angular, TypeScript'

export const cvSummary =
  "Senior software engineer with 6 years of front-end experience, 5 of them in banking. I led the front end of PASHA Bank's business onboarding app and built the component library used by 20+ developers. Open to remote work and relocation."

export const jobs: Job[] = [
  {
    company: 'PASHA Bank',
    role: 'Software Engineer',
    place: 'Baku, Azerbaijan',
    dates: 'December 2023 – present',
    summary: 'I led the front-end of the onboarding app for business clients. The platform has 80+ front-end repos: 2 host apps and 75+ micro frontends. I built a component library that 20+ engineers use.',
    figure: { value: '80+', label: 'front-end repos' },
    stack: ['React', 'TypeScript', 'Module Federation', 'Storybook', 'Jest'],
    highlights: [
      "Led front-end development of the bank's digital onboarding app for SME and Corporate & Investment Banking (CIB) clients, so business clients can open accounts fully online, which replaced a branch visit and emails.",
      'Built the "become a customer" sign-up flow, where business clients register with an ASAN İmza digital signature.',
      'Migrated monolithic front-end apps to micro frontends with Webpack 5 Module Federation (2 host apps, 75+ micro frontends), so they share dependencies without version conflicts.',
      'Architected a React and TypeScript UI component library, documented in Storybook and used by all 20+ front-end developers.',
      'Wrote multi-step sign-up forms in React and TypeScript, with ASAN İmza digital signature and REST APIs.',
      'Set front-end standards, reviewed code, and wrote unit and integration tests with Jest and React Testing Library to keep coverage at 80% or higher in every repository.',
    ],
  },
  {
    company: 'AccessBank',
    role: 'Software Engineer',
    place: 'Baku, Azerbaijan',
    dates: 'December 2021 – December 2023',
    summary: 'An operations platform with 30+ modules: payment monitoring, cards, terminals and compliance reports.',
    figure: { value: '30+', label: 'modules' },
    stack: ['Angular', 'TypeScript', 'SignalR', 'i18n'],
    highlights: [
      "Developed the bank's internal operations platform in Angular and TypeScript. It has 30+ modules for payments, compliance, lending and back office, and thousands of employees use it daily.",
      'Built monitoring tools for interbank payments through AZIPS, SWIFT and the low-value clearing system (XÖHKS), with live status counters, exception queues, postponed payment handling, PDF payment documents and Excel export.',
      'Created anti-money-laundering (goAML) reports with a rules-based validation engine covering 17 transaction types, and CRS/FATCA (W-8, W-9) forms for regulatory reporting.',
      'Added management screens for payment terminals, Visa and Mastercard card services, the corporate payment portal and MPay/eManat reconciliation.',
      'Added real-time progress for long-running jobs (tax payment files, credit bureau requests, card files) with SignalR.',
      "Made the admin panel for the bank's mobile app: stories, loan and card products, cashback partners and push notifications.",
      'Implemented JWT authentication with token refresh, role-based permissions and a shared component library for all modules.',
      'Migrated the app from legacy MVC to Angular and added internationalization (i18n) in 3 languages (AZ, EN, RU).',
    ],
  },
  {
    company: 'Zazmic',
    role: 'Front-End Engineer (Contract)',
    place: 'Remote',
    dates: 'November 2022 – March 2023',
    summary: 'A wine NFT marketplace with 40+ pages and card checkout.',
    figure: { value: '40+', label: 'pages' },
    stack: ['React', 'Web3.js', 'Socket.IO', 'Redux-Saga'],
    highlights: [
      'Developed the React front-end of Winechain, a wine NFT marketplace (40+ pages), and its admin panel, in a multinational team.',
      'Built Web3 buy and sell flows with Web3.js and smart contracts (USDC allowance and NFT approval checks), Magic wallets and Ramp card top-ups.',
      'Wrote the card checkout where users redeem NFTs for physical bottles: saved cards, shipping, EU delivery options, VAT totals and storage plans.',
      'Added real-time notifications with Socket.IO, Redux Toolkit and Redux-Saga.',
      'Built limited-release drop sales with countdowns, stock states and a KYC step.',
      'Mentored teammates and reviewed their code; added Husky pre-commit linting and production feature flags.',
    ],
  },
  {
    company: 'Baku Creative Projects',
    role: 'Front-End Developer',
    place: 'Baku, Azerbaijan',
    dates: 'November 2020 – August 2021',
    summary: 'Various responsive static websites, and SEO.',
    figure: { value: '20+', label: 'static sites' },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'SEO'],
    highlights: ['Built 20+ responsive static websites with HTML5, CSS3 and JavaScript, and improved their search rankings with SEO.'],
  },
]

export const freelance: CvEntry[] = [
  {
    company: 'DAYAQ',
    role: 'Sole developer, freelance',
    place: 'Home-care service, Azerbaijan',
    dates: '2026 – present',
    highlights: [
      'Build and run the marketing site and admin with Next.js, Prisma and PostgreSQL: product plan, design implementation, back end, deploys and handover to the client.',
      'Made the site in 3 languages (AZ, EN, RU), with an admin where the team publishes posts, news and vacancies without a developer.',
      'Set up canonical URLs, hreflang links, JSON-LD and a sitemap for local search, and end-to-end tests with Playwright that run before each release.',
    ],
  },
]

export const skills: string[] = [
  'TypeScript', 'JavaScript', 'React', 'React Hooks', 'Next.js', 'Angular', 'RxJS', 'Astro',
  'Redux', 'Redux Toolkit', 'Redux-Saga', 'Flux', 'Zustand', 'TanStack Query', 'React Hook Form', 'Zod', 'jQuery',
  'Micro Frontends', 'Module Federation', 'Webpack', 'Vite', 'Storybook',
  'HTML5', 'CSS3', 'SCSS', 'Tailwind CSS', 'Styled-components', 'Ant Design', 'Angular Material', 'Motion', 'Figma',
  'Node.js', 'Express', 'NestJS', 'REST APIs', 'WebSockets', 'Socket.IO', 'SignalR', 'Web3.js',
  'PostgreSQL', 'Prisma', 'MongoDB', 'Mongoose', 'JWT', 'OAuth',
  'Jest', 'React Testing Library', 'Vitest', 'Playwright', 'Unit testing',
  'Git', 'GitHub', 'Bitbucket', 'GitHub Actions', 'CI/CD', 'Docker', 'Vercel', 'pnpm', 'Husky',
  'Front-end development', 'Accessibility (WCAG)', 'Web performance', 'SEO', 'Internationalization (i18n)', 'Code review', 'Agile', 'Jira',
  'Claude Code', 'Codex', 'GitHub Copilot', 'MCP',
]
