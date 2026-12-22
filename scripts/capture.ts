import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { clients } from '../src/data/clients.ts'
import type { ClientSite } from '../src/lib/types.ts'
import { openBrowser } from './ab.ts'

type Captured = ClientSite & { capture: NonNullable<ClientSite['capture']> }

const browser = openBrowser('capture')
const visibleImagesLoaded = `[...document.images]
  .map((i) => [i, i.getBoundingClientRect()])
  .filter(([, r]) => r.width > 0 && r.height > 0 && r.top < innerHeight && r.bottom > 0 && r.left < innerWidth && r.right > 0)
  .every(([i]) => i.complete)`

const LOAD_WHOLE_PAGE = `(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 600) {
    scrollTo(0, y)
    await new Promise((done) => setTimeout(done, 150))
  }
  return true
})()`

function tidy({ capture }: Captured): string {
  return `(() => {
    for (const selector of ${JSON.stringify(capture.hide)}) document.querySelectorAll(selector).forEach((el) => el.style.setProperty('visibility', 'hidden', 'important'))
    scrollTo(0, ${capture.offset})
    return true
  })()`
}

function shoot(client: Captured, file: string, ...flags: string[]): void {
  browser.run('open', client.href)
  browser.run('wait', '--load', 'load')
  browser.run('wait', '--fn', visibleImagesLoaded)
  if (flags.length) browser.run('eval', LOAD_WHOLE_PAGE)
  browser.run('eval', tidy(client))
  browser.run('wait', '1500')
  browser.run('screenshot', ...flags, '--screenshot-format', 'jpeg', '--screenshot-quality', '90', file)
  console.log(file)
}

const captured = clients.filter((client): client is Captured => client.capture !== undefined)

try {
  browser.run('set', 'viewport', '1440', '900', '2')
  for (const client of captured) shoot(client, `src/assets/shots/${client.slug}.jpg`)
  browser.run('set', 'viewport', '1440', '900', '1')
  for (const client of captured) shoot(client, `src/assets/pages/${client.slug}.jpg`, '--full')
  browser.run('set', 'viewport', '390', '844', '2')
  for (const client of captured) {
    const file = `src/assets/pages/${client.slug}-phone.jpg`
    shoot(client, file, '--full')
    writeFileSync(file, execFileSync('ffmpeg', ['-loglevel', 'error', '-i', file, '-vf', 'crop=780:2440:0:0', '-q:v', '3', '-f', 'mjpeg', '-'], { maxBuffer: 1e8 }))
  }
} finally {
  browser.close()
}
