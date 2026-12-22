import type { Site } from './types.ts'

export type Schema = Record<string, unknown>

const COUNTRY_CODE = 'AZ'

export function jsonLd(data: Schema): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export const personId = (origin: string): string => `${origin}/#person`

export function author(site: Site, origin: string): Schema {
  return { '@type': 'Person', '@id': personId(origin), name: site.fullName, jobTitle: site.role, url: `${origin}/` }
}

export function homeSchema(site: Site, origin: string, image: string, knowsAbout: string[]): Schema {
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
        alternateName: site.handle,
        description: site.intro,
        jobTitle: site.role,
        knowsAbout,
        telephone,
        email: site.email,
        url: `${origin}/`,
        image,
        address,
        sameAs: site.links.map(({ href }) => href).filter((href) => href.startsWith('https://')),
      },
      {
        '@type': 'ProfilePage',
        '@id': `${origin}/#webpage`,
        url: `${origin}/`,
        name: `${site.fullName}, ${site.role.toLowerCase()} in ${site.city}`,
        inLanguage: 'en',
        isPartOf: { '@id': `${origin}/#website` },
        mainEntity: { '@id': personId(origin) },
        primaryImageOfPage: image,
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
