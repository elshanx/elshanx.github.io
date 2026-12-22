import { site } from './site.ts'

export const cards: Record<'home' | 'blog', { headline: string; line: string }> = {
  home: { headline: site.headline, line: `${site.role} in ${site.city}` },
  blog: { headline: site.blogTitle, line: 'Front-end, AI tools and what broke' },
}
