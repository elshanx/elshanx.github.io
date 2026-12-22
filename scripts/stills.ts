import { readdirSync, readFileSync } from 'node:fs'
import { cards, postCardName } from '../src/data/cards.ts'
import { openBrowser, requireServer } from './ab.ts'

const origin = 'http://localhost:4321'
await requireServer(origin, 'Run pnpm dev first')

const blog = 'src/content/blog'
const posts = readdirSync(blog).filter((slug) => /^draft: false$/m.test(readFileSync(`${blog}/${slug}/index.md`, 'utf8')))

const browser = openBrowser('stills')
try {
  browser.run('set', 'viewport', '1200', '630', '1')
  for (const name of [...Object.keys(cards), ...posts.map(postCardName)]) {
    browser.run('open', `${origin}/still/card/${name}/`)
    browser.run('wait', '--fn', "document.fonts.status === 'loaded' && [...document.images].every((image) => image.complete)")
    browser.run('screenshot', `src/assets/og/${name}.png`)
    console.log(`card ${name}`)
  }
} finally {
  browser.close()
}
