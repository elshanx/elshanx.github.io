import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'
import { siteUrl } from './src/lib/site-url.ts'

export default defineConfig({
  site: siteUrl(process.env),
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') })],
})
