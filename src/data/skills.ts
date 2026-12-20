const mine: string[] = ['Angular', 'React', 'TypeScript', 'RxJS', 'Micro frontends', 'Module Federation', 'Storybook', 'AZIPS', 'SWIFT', 'Web3 checkout']

const fullStack: string[] = [
  'JavaScript', 'Node.js', 'Next.js', 'Astro', 'Vue', 'Nuxt', 'Svelte', 'HTML', 'CSS', 'Tailwind CSS', 'Sass',
  'NgRx', 'Redux', 'Zustand', 'TanStack Query', 'Express', 'NestJS', 'Fastify', 'REST APIs', 'GraphQL', 'tRPC',
  'WebSockets', 'PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'OAuth', 'JWT', 'Docker', 'AWS', 'Vercel', 'Git',
  'GitHub Actions', 'CI/CD', 'Vite', 'Webpack', 'pnpm', 'Jest', 'Vitest', 'Playwright', 'Cypress', 'Motion',
  'React Native', 'Electron', 'Accessibility', 'Web performance', 'SEO', 'Figma',
]

export const skills: string[] = [...new Set([...mine, ...fullStack])]
