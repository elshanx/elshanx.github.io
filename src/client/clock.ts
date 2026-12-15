import { site } from '../data/site.ts'
import { callLine } from '../lib/contact.ts'
import { formatClock } from '../lib/time.ts'

function update(): void {
  const now = new Date()
  for (const line of document.querySelectorAll<HTMLElement>('[data-call-line]')) line.textContent = callLine(now, site)
  for (const clock of document.querySelectorAll<HTMLElement>('[data-clock]')) {
    clock.textContent = `${formatClock(now, site.timeZone)}, ${site.utcOffsetLabel}`
  }
}

update()
setInterval(update, 30_000)
