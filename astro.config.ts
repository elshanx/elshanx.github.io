import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'
import { builtHtml, isIndexable, modifiedTime } from './src/lib/built-page.ts'
import { siteUrl } from './src/lib/site-url.ts'

export default defineConfig({
  site: siteUrl(process.env),
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/') && isIndexable(builtHtml(page)),
      serialize: (item) => ({ ...item, lastmod: modifiedTime(builtHtml(item.url)) }),
    }),
  ],
})
