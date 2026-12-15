import { clients } from '../src/data/clients.ts'
import { openBrowser } from './ab.ts'

const origin = 'http://localhost:4321'
const running = await fetch(origin).then(({ ok }) => ok, () => false)
if (!running) {
  console.error('Run pnpm dev first')
  process.exit(1)
}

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
