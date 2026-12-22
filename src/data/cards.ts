import { site } from './site.ts'

export interface Card {
  headline: string
  line: string
  picture?: string
}

export const cards: Record<'home' | 'blog' | 'qaqash', Card> = {
  home: { headline: site.headline, line: `${site.role} in ${site.city}` },
  blog: { headline: site.blogTitle, line: 'Front-end, AI tools and what broke' },
  qaqash: { headline: 'qaqash', line: 'Claude Code companion for the Mac notch', picture: 'work/qaqash-allow.webp' },
}
