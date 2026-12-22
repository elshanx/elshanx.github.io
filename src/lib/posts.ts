import type { Lang, PostData } from './types.ts'

export const LANG_NAMES: Record<Lang, string> = { en: 'English', az: 'Azərbaycanca', ru: 'Русский' }

export interface PostEntry {
  id: string
  body?: string
  data: PostData
}

export interface PostVersion {
  slug: string
  lang: Lang
  isOriginal: boolean
  path: string
}

const FILES = ['index', 'az', 'ru'] as const
const WORDS_PER_MINUTE = 200

function parts(id: string): { slug: string; file: (typeof FILES)[number] } {
  const [slug, file, extra] = id.split('/')
  const known = FILES.find((name) => name === file)
  if (!slug || !known || extra !== undefined) throw new Error(`Bad post file: ${id}`)
  return { slug, file: known }
}

export function postVersion(entry: PostEntry): PostVersion {
  const { slug, file } = parts(entry.id)
  if (file === 'index') return { slug, lang: entry.data.lang, isOriginal: true, path: `/blog/${slug}/` }
  return { slug, lang: file, isOriginal: false, path: `/blog/${slug}/${file}/` }
}

export function visiblePosts<T extends PostEntry>(entries: T[], showDrafts: boolean): T[] {
  const shown = entries.filter(({ data }) => showDrafts || !data.draft)
  const originals = new Set(shown.map(postVersion).filter(({ isOriginal }) => isOriginal).map(({ slug }) => slug))
  return shown.filter((entry) => originals.has(postVersion(entry).slug))
}

export function originalsNewestFirst<T extends PostEntry>(entries: T[]): T[] {
  return entries.filter((entry) => postVersion(entry).isOriginal).sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export function nextPost<T extends PostEntry>(entries: T[], slug: string): T | undefined {
  const posts = originalsNewestFirst(entries)
  const index = posts.findIndex((post) => postVersion(post).slug === slug)
  return posts.length > 1 ? posts[(index + 1) % posts.length] : undefined
}

export function versionsOf<T extends PostEntry>(entries: T[], slug: string): T[] {
  const rank = (entry: T): number => FILES.indexOf(parts(entry.id).file)
  return entries.filter((entry) => parts(entry.id).slug === slug).sort((a, b) => rank(a) - rank(b))
}

export function readingSeconds(body: string): number {
  return (body.split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE) * 60
}

export function readingMinutes(body: string): number {
  return Math.max(1, Math.ceil(readingSeconds(body) / 60))
}
