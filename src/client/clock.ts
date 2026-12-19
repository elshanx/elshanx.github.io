import { site } from '../data/site.ts'
import { callLine } from '../lib/contact.ts'

function update(): void {
  const now = new Date()
  for (const line of document.querySelectorAll<HTMLElement>('[data-call-line]')) line.textContent = callLine(now, site)
}

update()
setInterval(update, 30_000)
