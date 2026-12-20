import { animate, hover } from 'motion'

const SLOW = 0.2
const EASE = { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] } as const

function easeSpeed(track: Element, to: number): void {
  const [loop] = track.getAnimations()
  if (!loop) return
  animate(loop.playbackRate, to, { ...EASE, onUpdate: (rate) => (loop.playbackRate = rate) })
}

function bind(ticker: HTMLElement): void {
  const track = ticker.querySelector('.track')
  if (!track) return
  hover(ticker, () => {
    easeSpeed(track, SLOW)
    return () => easeSpeed(track, 1)
  })
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll<HTMLElement>('.ticker').forEach(bind)
