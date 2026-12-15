import type { ExternalLink, Project } from '../lib/types.ts'
import { dayaq } from './projects/dayaq.ts'
import { frontpage } from './projects/frontpage.ts'
import { qaqash } from './projects/qaqash.ts'

export const projects: Project[] = [dayaq, frontpage, qaqash]

export const moreWork: ExternalLink[] = [
  { label: 'devports', href: 'https://github.com/elshanx/devports', display: 'A menu bar app for the dev servers on your ports' },
  { label: 'devclean', href: 'https://github.com/elshanx/devclean', display: 'Finds and deletes node_modules and .next folders' },
]
