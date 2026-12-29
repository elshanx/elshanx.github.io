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
    role: 'Freelance developer',
    place: 'Home-care service, Azerbaijan',
    dates: '2026 – present',
    highlights: [
      'Build and run the marketing site and admin with Next.js, Prisma and PostgreSQL: product plan, design implementation, back end, deploys and handover to the client.',
      'Made the site in 3 languages (AZ, EN, RU), with an admin where the team publishes posts, news and vacancies without a developer.',
      'Secured the admin with HttpOnly, Secure, SameSite session cookies, CSRF origin checks, role checks and rate limits on sign-in and job applications.',
      'Added Content Security Policy, HSTS and anti-clickjacking headers, and server-side Zod validation of form data.',
      'Set up canonical URLs, hreflang links, JSON-LD and a sitemap for local search, and end-to-end tests with Playwright that run before each release.',
    ],
  },
  {
    company: 'FIRST LEGO League Azerbaijan',
    role: 'Freelance developer',
    place: 'Robotics league, Azerbaijan',
    dates: '2022 – 2023',
    highlights: [
      'Built the national robotics league website from zero with Next.js, in Azerbaijani and English with next-i18next.',
      'Built a role-based React dashboard where admins and team consultants manage teams and members, with email verification and password reset.',
      'Wrote the Express and MongoDB API with JWT authentication, bcrypt password hashing and admin-only Excel export of all teams.',
      'Secured the API with rate limiting, Helmet security headers and protection against NoSQL injection, XSS and parameter pollution.',
    ],
  },
  {
    company: 'Elal',
    role: 'Freelance developer',
    place: 'E-commerce marketplace, Azerbaijan',
    dates: '2021 – 2022',
    highlights: [
      'Built the front end of an e-commerce marketplace with Next.js and TypeScript, where users list, request and save products.',
      'Designed the data layer with Redux Toolkit Query: token-based authentication, request caching and automatic logout on expired sessions.',
      'Implemented sign-up with one-time confirmation codes, schema-validated forms, debounced filters, drag-and-drop image upload and keyboard navigation.',
    ],
  },
  {
    company: 'Time Academy',
    role: 'Freelance developer',
    place: 'English and IELTS courses, Azerbaijan',
    dates: '2021 – 2023',
    highlights: [
      'Built the course website from zero as a static site with Gatsby, React and styled-components.',
      'Made the blog, alumni, certificates, reviews, team and service pages from Markdown and MDX content queried with GraphQL.',
      'Improved search and speed with optimized responsive images, a sitemap, robots rules, page metadata and Google Analytics.',
      'Kept the attack surface small with no server or database, and protected external links with noopener noreferrer.',
    ],
  },
  {
    company: 'Diksiya Akademiyası',
    role: 'Freelance developer',
    place: 'Speech and diction courses, Azerbaijan',
    dates: '2021',
    highlights: [
      'Built a video course platform from zero with Next.js and Redux: course catalog, lesson pages and a personal course library.',
      'Implemented registration, sign-in and password reset, course ratings and reviews, and instructor applications.',
    ],
  },
]

export const skills: string[] = [
  'TypeScript', 'JavaScript', 'React', 'React Hooks', 'Next.js', 'Angular', 'RxJS', 'Astro', 'Gatsby',
  'Redux', 'Redux Toolkit', 'RTK Query', 'Redux-Saga', 'Flux', 'Zustand', 'TanStack Query', 'React Hook Form', 'Formik', 'Zod', 'Yup', 'jQuery',
  'Micro Frontends', 'Module Federation', 'Webpack', 'Vite', 'Storybook',
  'HTML5', 'CSS3', 'SCSS', 'Tailwind CSS', 'shadcn/ui', 'Styled-components', 'Ant Design', 'Angular Material', 'Material UI', 'Motion', 'Figma',
  'Node.js', 'Express', 'NestJS', 'REST APIs', 'GraphQL', 'WebSockets', 'Socket.IO', 'SignalR', 'Web3.js',
  'PostgreSQL', 'Prisma', 'MongoDB', 'Mongoose', 'JWT', 'OAuth',
  'Jest', 'React Testing Library', 'Vitest', 'Playwright', 'Unit testing',
  'Git', 'GitHub', 'Bitbucket', 'GitHub Actions', 'CI/CD', 'Docker', 'Vercel', 'pnpm', 'Husky',
  'Front-end development', 'Accessibility (WCAG)', 'Web security (CSRF, CSP, XSS)', 'Web performance', 'SEO', 'Internationalization (i18n)', 'Code review', 'Agile', 'Jira',
  'Claude Code', 'Codex', 'GitHub Copilot', 'MCP',
]
