import { animate, scroll } from 'motion'

type ScrollOptions = NonNullable<Parameters<typeof scroll>[1]>

const EASE: [number, number, number, number] = [0.65, 0, 0.35, 1]

function bind(pin: HTMLElement): void {
  const rail = pin.querySelector<HTMLElement>('.rail')
  const cards = [...pin.querySelectorAll<HTMLElement>('.rail > li')]
  if (!rail || cards.length === 0) return
  let distance = 0
  const measure = (): void => {
    distance = cards[cards.length - 1].offsetLeft
  }
  measure()
  addEventListener('resize', measure)
  scroll(
    (progress: number) => {
      rail.style.transform = `translateX(${-progress * distance}px)`
      cards.forEach((card, index) => {
        const focus = Math.max(0, 1 - Math.abs(progress * (cards.length - 1) - index))
        card.style.setProperty('--focus', String(focus))
        card.toggleAttribute('data-on', focus > 0.6)
      })
    },
    { target: pin, offset: ['start start', 'end end'] },
  )
  const entry: ScrollOptions = { target: pin, offset: ['start end', 'start start'] }
  const [first] = cards
  scroll(animate(first, { clipPath: ['inset(14% 10% round 2px)', 'inset(0% 0% round 2px)'] }, { ease: EASE }), entry)
  first.querySelectorAll<HTMLElement>(':scope > *').forEach((part, index) => {
    scroll(animate(part, { y: [64 + index * 32, 0], opacity: [0, 1] }, { ease: EASE }), entry)
  })
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll<HTMLElement>('[data-rail]').forEach(bind)
}
