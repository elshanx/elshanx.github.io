import { inView } from 'motion'
import { playTone } from './guitar-tone.ts'

const MIDDLE = 40
const DECAY_S = 0.42
const LENGTH_S = 2.2
const STAGGER_S = 0.075
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const moving = new Map<SVGPathElement, number>()

function vibrate(row: HTMLElement, x: number, force: number): void {
  const path = row.querySelector<SVGPathElement>('path')
  if (!path || calm) return
  const speed = 48 + Number(row.dataset.hz) / 6
  const start = performance.now()
  cancelAnimationFrame(moving.get(path) ?? 0)
  const frame = (now: number): void => {
    const time = Math.max(0, now - start) / 1000
    const bend = time > LENGTH_S ? 0 : force * Math.exp(-time / DECAY_S) * Math.cos(speed * time)
    path.setAttribute('d', `M0 ${MIDDLE}Q${x} ${MIDDLE + bend * 2} 100 ${MIDDLE}`)
    if (time <= LENGTH_S) moving.set(path, requestAnimationFrame(frame))
  }
  moving.set(path, requestAnimationFrame(frame))
}

function strum(rows: HTMLElement[], audible: boolean): void {
  rows.forEach((row, index) => {
    setTimeout(() => vibrate(row, 30 + index * 6, 15), index * STAGGER_S * 1000)
    if (audible) playTone(Number(row.dataset.hz), index * STAGGER_S)
  })
}

function bind(section: HTMLElement): void {
  const rows = [...section.querySelectorAll<HTMLElement>('[data-hz]')]
  let last: number | undefined
  section.querySelector('[data-strum]')?.addEventListener('click', () => strum(rows, true))
  section.addEventListener('pointerleave', () => (last = undefined))
  section.addEventListener('pointermove', ({ clientX, clientY, pointerType }) => {
    if (pointerType !== 'mouse') return
    const from = last ?? clientY
    last = clientY
    for (const row of rows) {
      const line = row.getBoundingClientRect().bottom
      if (from < line === clientY < line) continue
      vibrate(row, (clientX / innerWidth) * 100, Math.sign(clientY - from) * Math.min(18, 6 + Math.abs(clientY - from)))
    }
  })
  for (const row of rows) {
    row.addEventListener('click', ({ target, clientX }) => {
      if (target instanceof Element && target.closest('a')) return
      vibrate(row, (clientX / innerWidth) * 100, 16)
      playTone(Number(row.dataset.hz))
    })
  }
  const stop = inView(section, () => {
    strum(rows, false)
    stop()
  }, { amount: 0.5 })
}

document.querySelectorAll<HTMLElement>('[data-strings]').forEach(bind)
