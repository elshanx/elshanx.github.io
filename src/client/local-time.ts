import { inView } from 'motion'

const MINUTE_MS = 60_000

function show(clock: HTMLTimeElement): void {
  const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: clock.dataset.zone })
  clock.textContent = format.format(new Date())
}

for (const clock of document.querySelectorAll<HTMLTimeElement>('time[data-zone]')) {
  inView(clock, () => {
    let timer = 0
    const tick = (): void => {
      show(clock)
      timer = window.setTimeout(tick, MINUTE_MS - (Date.now() % MINUTE_MS))
    }
    tick()
    return () => clearTimeout(timer)
  })
}
