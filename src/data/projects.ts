import type { PetProject, Project, Tool } from '../lib/types.ts'
import { dayaq } from './projects/dayaq.ts'
import { frontpage } from './projects/frontpage.ts'
import { qaqash } from './projects/qaqash.ts'

export const projects: Project[] = [dayaq, frontpage, qaqash]

export const tools: Tool[] = [
  {
    name: 'devports',
    href: 'https://github.com/elshanx/devports',
    summary: 'A macOS menu bar app to see, open, stop and restart the dev servers on your ports.',
    stack: 'Swift, macOS',
    image: 'work/devports.png',
    alt: 'The devports menu in light and dark mode, listing dev servers with their ports',
  },
  {
    name: 'devclean',
    href: 'https://github.com/elshanx/devclean',
    summary: 'Finds and deletes node_modules and .next folders to free disk space.',
    stack: 'Rust, command line',
    image: 'work/devclean.png',
    alt: 'devclean in a terminal, listing node_modules and .next folders by size',
  },
]

export const repos: PetProject[] = [
  {
    name: 'az-jobs-mcp',
    href: 'https://github.com/elshanx/az-jobs-mcp',
    summary: 'MCP server that lets AI assistants search jobs, internships and companies on jobsearch.az and Glorri.',
    stack: 'TypeScript, MCP, npm',
  },
  {
    name: 'chronosphere',
    href: 'https://github.com/elshanx/chronosphere',
    summary: 'Version control for AI engineering with semantic diff and merge for TypeScript, Python, Rust and Go.',
    stack: 'Rust, tree-sitter',
  },
  {
    name: 'portfolio',
    href: 'https://github.com/elshanx/elshanx.github.io',
    summary: 'This website: a static site with scroll animations, a blog and this CV page.',
    stack: 'Astro, TypeScript, Motion',
  },
]
