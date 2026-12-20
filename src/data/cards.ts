import { site } from './site.ts'

const unbroken = (text: string): string => text.replaceAll(' ', '\u00a0')

export const cards: Record<'home' | 'blog', string> = {
  home: `${site.role} in Baku. ${unbroken(`Call ${site.phone.display}`)}`,
  blog: 'Writing on fast websites, search and one-tap calls',
}
