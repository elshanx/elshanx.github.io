import type { Project, Site } from './types.ts'
import { personId } from './schema.ts'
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

export function blogSchema(site: Site, origin: string, description: string): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${origin}/blog/#blog`,
    name: `Writing by ${site.fullName}`,
    description,
    url: `${origin}/blog/`,
    author: { '@type': 'Person', '@id': personId(origin), name: site.fullName, url: `${origin}/` },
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
    creator: { '@type': 'Person', '@id': personId(origin), name: site.fullName, url: `${origin}/` },
  }
}

export function profileSchema(site: Site, origin: string): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${origin}/cv/`,
    mainEntity: { '@type': 'Person', '@id': personId(origin), name: site.fullName, jobTitle: site.role, url: `${origin}/` },
  }
}
