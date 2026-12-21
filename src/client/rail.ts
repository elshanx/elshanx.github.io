import { scroll } from 'motion'

const GROW_FROM = 0.8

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
  scroll((progress: number) => cards[0].style.setProperty('--grow', String(GROW_FROM + progress * (1 - GROW_FROM))), {
    target: pin,
    offset: ['start end', 'start start'],
  })
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll<HTMLElement>('[data-rail]').forEach(bind)
}
