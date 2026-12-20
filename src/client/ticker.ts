import { animate, hover } from 'motion'

const SLOW = 0.2
const EASE = { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] } as const
const FOLLOW = { type: 'spring', stiffness: 260, damping: 26, mass: 0.6 } as const
const POP = { type: 'spring', stiffness: 380, damping: 28 } as const

function easeSpeed(track: Element, to: number): void {
  const [loop] = track.getAnimations()
  if (!loop) return
  animate(loop.playbackRate, to, { ...EASE, onUpdate: (rate) => (loop.playbackRate = rate) })
}

function bind(ticker: HTMLElement): void {
  const track = ticker.querySelector('.track')
  const float = ticker.querySelector<HTMLElement>('.float')
  const picture = float?.querySelector('img')
  if (!track || !float || !picture) return
  let placed = false

  const follow = (event: PointerEvent): void => {
    const point = { x: event.clientX, y: event.clientY }
    if (placed) animate(float, point, FOLLOW)
    else animate(float, point, { duration: 0 })
    placed = true
  }

  hover(ticker, () => {
    easeSpeed(track, SLOW)
    ticker.addEventListener('pointermove', follow)
    return () => {
      easeSpeed(track, 1)
      ticker.removeEventListener('pointermove', follow)
      placed = false
    }
  })

  hover(ticker.querySelectorAll<HTMLElement>('a[data-shot]'), (link) => {
    if (link instanceof HTMLElement) picture.src = link.dataset.shot ?? ''
    float.classList.add('on')
    animate(float, { scale: 1 }, POP)
    return () => {
      float.classList.remove('on')
      animate(float, { scale: 0 }, POP)
    }
  })
}

const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
if (fine && !calm) document.querySelectorAll<HTMLElement>('.ticker').forEach(bind)
