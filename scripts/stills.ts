import { clients } from '../src/data/clients.ts'
import { openBrowser, requireServer } from './ab.ts'

const origin = 'http://localhost:4321'
await requireServer(origin, 'Run pnpm dev first')

const browser = openBrowser('stills')
try {
  browser.run('set', 'viewport', '960', '720', '2')
  for (const { slug } of clients) {
    browser.run('open', `${origin}/still/${slug}/`)
    browser.run('wait', '--fn', "document.documentElement.dataset.stillReady === 'true'")
    browser.run('screenshot', '--screenshot-format', 'jpeg', '--screenshot-quality', '92', `src/assets/stills/${slug}.jpg`)
    console.log(slug)
  }
} finally {
  browser.close()
}
