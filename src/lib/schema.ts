import type { PostData, Site } from './types.ts'

export type Schema = Record<string, unknown>

const COUNTRY_CODE = 'AZ'

export function jsonLd(data: Schema): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export const personId = (origin: string): string => `${origin}/#person`

export function homeSchema(site: Site, origin: string, image: string): Schema {
  const telephone = `+${site.phone.digits}`
  const address = { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: COUNTRY_CODE }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: `${origin}/`,
        name: site.fullName,
        alternateName: site.handle,
        inLanguage: 'en',
        publisher: { '@id': personId(origin) },
      },
      {
        '@type': 'Person',
        '@id': personId(origin),
        name: site.fullName,
        jobTitle: site.role,
        telephone,
        email: site.email,
        url: `${origin}/`,
        image,
        address,
        sameAs: site.links.map(({ href }) => href).filter((href) => href.startsWith('https://')),
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${origin}/#service`,
        name: `${site.fullName}, ${site.role.toLowerCase()}`,
        description: site.intro,
        url: `${origin}/`,
        image,
        telephone,
        email: site.email,
        address,
        areaServed: [site.country, 'Worldwide'],
        founder: { '@id': personId(origin) },
      },
    ],
  }
}

export function postSchema(post: PostData, url: string, site: Site, origin: string, image: string): Schema {
  const datePublished = post.date.toISOString()
  const person = { '@type': 'Person', '@id': personId(origin), name: site.fullName, url: `${origin}/` }
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    inLanguage: post.lang,
    datePublished,
    dateModified: post.updated?.toISOString() ?? datePublished,
    url,
    mainEntityOfPage: url,
    image,
    author: person,
    publisher: person,
    isPartOf: { '@id': `${origin}/blog/#blog` },
  }
}
