import { readingMinutes } from './posts.ts'
import { author } from './schema.ts'
import type { Schema } from './schema.ts'
import type { PostData, Site } from './types.ts'

const LINK = /\]\((https:\/\/[^)\s]+)\)/g

export function sourcesOf(body: string): string[] {
  return [...new Set([...body.matchAll(LINK)].map(([, href]) => href))]
}

export function postSchema(post: PostData, body: string, url: string, site: Site, origin: string, image: string): Schema {
  const datePublished = post.date.toISOString()
  const person = author(site, origin)
  const sources = sourcesOf(body)
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#post`,
    headline: post.title,
    description: post.description,
    articleSection: post.topic,
    keywords: post.tags,
    about: post.tags.slice(0, 3).map((name) => ({ '@type': 'Thing', name })),
    mentions: post.tags.slice(3).map((name) => ({ '@type': 'Thing', name })),
    citation: sources.map((source) => ({ '@type': 'WebPage', url: source })),
    wordCount: body.split(/\s+/).filter(Boolean).length,
    timeRequired: `PT${readingMinutes(body)}M`,
    isAccessibleForFree: true,
    inLanguage: post.lang,
    datePublished,
    dateModified: post.updated?.toISOString() ?? datePublished,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
    author: person,
    publisher: person,
    isPartOf: { '@type': 'Blog', '@id': `${origin}/blog/#blog`, name: site.blogTitle },
  }
}
