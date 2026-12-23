const mine: string[] = ['Angular', 'React', 'TypeScript', 'RxJS', 'Micro frontends', 'Module Federation', 'Storybook', 'Web3']

const fullStack: string[] = [
  'JavaScript', 'Node.js', 'Next.js', 'Astro', 'HTML', 'CSS', 'Tailwind CSS', 'Sass',
  'NgRx', 'Redux', 'Zustand', 'TanStack Query', 'Express', 'NestJS', 'Fastify', 'REST APIs', 'GraphQL', 'tRPC',
  'WebSockets', 'PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'OAuth', 'JWT', 'Docker', 'AWS', 'Vercel', 'Git',
  'GitHub Actions', 'CI/CD', 'Vite', 'Webpack', 'pnpm', 'Jest', 'Vitest', 'Playwright', 'Cypress', 'Motion',
  'Electron', 'Accessibility', 'Web performance', 'SEO', 'Figma',
  'Claude Code', 'Codex', 'GitHub Copilot', 'MCP',
]

export const skills: string[] = [...new Set([...mine, ...fullStack])]
