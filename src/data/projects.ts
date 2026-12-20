import type { Project, Tool } from '../lib/types.ts'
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
