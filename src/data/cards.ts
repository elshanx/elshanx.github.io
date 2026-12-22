import { site } from './site.ts'

export const cards: Record<'home' | 'blog', { headline: string; line: string }> = {
  home: { headline: site.headline, line: `${site.role} in ${site.city}` },
  blog: { headline: 'Writing', line: 'Fast websites, search and one-tap calls' },
}
