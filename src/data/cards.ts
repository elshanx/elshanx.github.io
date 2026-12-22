import { site } from './site.ts'

export interface Card {
  layout: 'board' | 'picture' | 'title'
  headline: string
  line: string
  address: string
  picture?: string
}

const address = 'elshanx.github.io'

export const cards: Record<'home' | 'blog' | 'qaqash', Card> = {
  home: { layout: 'board', headline: site.headline, line: `${site.role} in ${site.city}`, address },
  blog: { layout: 'title', headline: site.blogTitle, line: 'Front-end, AI tools and what broke', address: `${address}/blog` },
  qaqash: { layout: 'picture', headline: 'qaqash', line: 'Claude Code companion for the Mac notch', address, picture: 'work/qaqash-allow.webp' },
}

export function postCard(title: string): Card {
  return { layout: 'title', headline: title, line: site.blogTitle, address: `${address}/blog` }
}

export const postCardName = (slug: string): string => `post-${slug}`
