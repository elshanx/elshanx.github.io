import type { PetProject, Project, Site } from './types.ts'
import { author } from './schema.ts'
import type { Schema } from './schema.ts'

export interface Crumb {
  name: string
  path: string
}

export function withBreadcrumbs(schema: Schema, crumbs: Crumb[], origin: string): Schema {
  const trail = {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: `${origin}${path}`,
    })),
  }
  const { '@context': context, ...node } = schema
  return { '@context': context, '@graph': [node, trail] }
}

export interface BlogEntry {
  title: string
  path: string
  date: Date
}

export function codeSchema(repos: Pick<PetProject, 'name' | 'href' | 'summary'>[], site: Site, origin: string): Schema[] {
  return repos.map(({ name, href, summary }) => ({
    '@type': 'SoftwareSourceCode',
    name,
    description: summary,
    codeRepository: href,
    author: author(site, origin),
  }))
}

export function blogSchema(site: Site, origin: string, description: string, entries: BlogEntry[]): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${origin}/blog/#blog`,
    name: site.blogTitle,
    description,
    url: `${origin}/blog/`,
    inLanguage: 'en',
    author: author(site, origin),
    blogPost: entries.map(({ title, path, date }) => ({
      '@type': 'BlogPosting',
      '@id': `${origin}${path}#post`,
      headline: title,
      url: `${origin}${path}`,
      datePublished: date.toISOString(),
    })),
  }
}

export function projectSchema({ title, summary, slug }: Project, site: Site, origin: string, image: string): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: title,
    description: summary,
    url: `${origin}/work/${slug}/`,
    image,
    creator: author(site, origin),
  }
}

export function profileSchema(site: Site, origin: string): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${origin}/cv/`,
    mainEntity: author(site, origin),
  }
}
