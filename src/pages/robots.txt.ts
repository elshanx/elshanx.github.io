import type { APIContext } from 'astro'
import { requireSite } from '../lib/site-url.ts'

export function GET({ site }: APIContext): Response {
  const sitemap = new URL('sitemap-index.xml', requireSite(site)).href
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
