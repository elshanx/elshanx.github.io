import { cubicBezier, scroll } from 'motion'

const ease = cubicBezier(0.65, 0, 0.35, 1)
const clamp = (value: number): number => Math.min(1, Math.max(0, value))

function bind(pin: HTMLElement): void {
  const rail = pin.querySelector<HTMLElement>('.rail')
  const sheet = pin.querySelector<HTMLElement>('.sheet')
  const cards = [...pin.querySelectorAll<HTMLElement>('.rail > li')]
  if (!rail || !sheet || cards.length === 0) return
  const [first, ...rest] = cards
  let distance = 0
  let inset = { x: 0, y: 0 }
  const measure = (): void => {
    distance = cards[cards.length - 1].offsetLeft
    inset = { x: (sheet.offsetWidth - first.offsetWidth) / 2, y: (sheet.offsetHeight - first.offsetHeight) / 2 }
  }
  measure()
  addEventListener('resize', measure)

  const shrink = (progress: number): void => {
    const amount = ease(progress)
    sheet.style.visibility = progress < 1 ? 'visible' : 'hidden'
    sheet.style.clipPath = `inset(${amount * inset.y}px ${amount * inset.x}px round ${amount * 2}px)`
    rest.forEach((card, index) => {
      const arrive = ease(clamp((progress - 0.5 - index * 0.05) / 0.25))
      card.style.translate = `${(1 - arrive) * 60}vw 0`
      card.style.opacity = String(arrive)
    })
  }

  const slide = (progress: number): void => {
    rail.style.transform = `translateX(${-progress * distance}px)`
    cards.forEach((card, index) => {
      const focus = Math.max(0, 1 - Math.abs(progress * (cards.length - 1) - index))
      card.style.setProperty('--focus', String(focus))
      card.toggleAttribute('data-on', focus > 0.6)
    })
  }

  scroll(
    (progress: number) => {
      const travel = pin.offsetHeight - innerHeight
      const scrolled = progress * travel
      shrink(clamp(scrolled / innerHeight))
      slide(clamp((scrolled - innerHeight) / (travel - innerHeight)))
    },
    { target: pin, offset: ['start start', 'end end'] },
  )
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll<HTMLElement>('[data-rail]').forEach(bind)
}
