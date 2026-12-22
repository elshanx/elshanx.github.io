import { readFileSync } from 'node:fs'

const MODIFIED = /<meta property="article:modified_time" content="([^"]+)"/

export function isIndexable(html: string): boolean {
  return !/<meta name="robots" content="noindex/.test(html)
}

export function modifiedTime(html: string): string | undefined {
  return MODIFIED.exec(html)?.[1]
}

export function builtHtml(url: string): string {
  return readFileSync(`dist${new URL(url).pathname}index.html`, 'utf8')
}
