import { author } from './schema.ts'
import type { Schema } from './schema.ts'
import type { HireCopy, PageLang, Site } from './types.ts'

export function hireSchema(copy: HireCopy, lang: PageLang, site: Site, origin: string): Schema {
  const url = `${origin}${copy.path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: copy.title,
    description: copy.description,
    url,
    provider: { ...author(site, origin), telephone: `+${site.phone.digits}`, email: site.email },
    areaServed: [{ '@type': 'Country', name: site.country }, 'Worldwide'],
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: url, availableLanguage: lang },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: copy.offersTitle,
      itemListElement: copy.offers.map(({ slug, name, text }) => ({
        '@type': 'Offer',
        url: `${url}#${slug}`,
        itemOffered: { '@type': 'Service', name, description: text },
      })),
    },
  }
}
