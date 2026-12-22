import { projects, repos, tools } from '../data/projects.ts'
import type { PetProject, Project } from './types.ts'


export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

export function projectSlugs(): string[] {
  return projects.map(({ slug }) => slug)
}

export function nextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug)
  return projects[(index + 1) % projects.length]
}

export function petProjects(): PetProject[] {
  const own = ['qaqash', 'frontpage'].flatMap((slug) => getProject(slug) ?? [])
  return [
    ...own.map(({ slug, title, summary, stack }) => ({
      name: title,
      href: `/work/${slug}/`,
      summary,
      stack: stack.join(', '),
    })),
    ...tools.map(({ name, href, summary, stack }) => ({ name, href, summary, stack })),
    ...repos,
  ]
}
