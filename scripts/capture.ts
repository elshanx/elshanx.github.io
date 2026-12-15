import { clients } from '../src/data/clients.ts'
import type { ClientSite } from '../src/lib/types.ts'
import { openBrowser } from './ab.ts'

const browser = openBrowser('capture')
const visibleImagesLoaded = `[...document.images]
  .map((i) => [i, i.getBoundingClientRect()])
  .filter(([, r]) => r.width > 0 && r.height > 0 && r.top < innerHeight && r.bottom > 0 && r.left < innerWidth && r.right > 0)
  .every(([i]) => i.complete)`

function tidy({ capture }: ClientSite): string {
  return `(() => {
    for (const selector of ${JSON.stringify(capture.hide)}) document.querySelectorAll(selector).forEach((el) => el.style.setProperty('visibility', 'hidden', 'important'))
    scrollTo(0, ${capture.offset})
    return true
  })()`
}

function shoot(client: ClientSite, file: string): void {
  browser.run('open', client.href)
  browser.run('wait', '--load', 'load')
  browser.run('wait', '--fn', visibleImagesLoaded)
  browser.run('eval', tidy(client))
  browser.run('wait', '1500')
  browser.run('screenshot', '--screenshot-format', 'jpeg', '--screenshot-quality', '90', file)
  console.log(file)
}

try {
  browser.run('set', 'viewport', '1440', '900', '2')
  for (const client of clients) shoot(client, `src/assets/shots/${client.slug}.jpg`)
  browser.run('set', 'viewport', '390', '844', '3')
  shoot(clients[0], 'src/assets/shots/dayaq-phone.jpg')
} finally {
  browser.close()
}
