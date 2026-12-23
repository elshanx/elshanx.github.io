export function poseRail(pin: HTMLElement): void {
  const rail = pin.querySelector<HTMLElement>('.rail')
  const sheet = pin.querySelector<HTMLElement>('.sheet')
  const cards = Array.from(pin.querySelectorAll<HTMLElement>('.rail > li'))
  if (!rail || !sheet || cards.length === 0) return
  const clamp = (value: number): number => Math.min(1, Math.max(0, value))
  const curve = (from: number, to: number, time: number): number =>
    3 * (1 - time) ** 2 * time * from + 3 * (1 - time) * time ** 2 * to + time ** 3
  const ease = (x: number): number => {
    let low = 0
    let high = 1
    for (let step = 0; step < 24; step++) {
      const middle = (low + high) / 2
      if (curve(0.65, 0.35, middle) < x) low = middle
      else high = middle
    }
    return curve(0, 1, (low + high) / 2)
  }
  const [first, ...rest] = cards
  const view = sheet.offsetHeight
  const travel = pin.offsetHeight - view
  const scrolled = clamp(-pin.getBoundingClientRect().top / travel) * travel
  const shrink = clamp(scrolled / view)
  const slide = clamp((scrolled - view) / (travel - view))
  const pose = [shrink, slide, innerWidth, view].join(' ')
  if (pin.dataset.pose === pose) return
  pin.dataset.pose = pose
  const amount = ease(shrink)
  const insetX = (sheet.offsetWidth - first.offsetWidth) / 2
  const insetY = (sheet.offsetHeight - first.offsetHeight) / 2
  sheet.style.visibility = shrink < 1 ? 'visible' : 'hidden'
  sheet.style.clipPath = `inset(${amount * insetY}px ${amount * insetX}px round ${amount * 2}px)`
  pin.style.setProperty('--melt', `${clamp(shrink / 0.4) * 100}%`)
  rest.forEach((card, index) => {
    const arrive = ease(clamp((shrink - 0.5 - index * 0.05) / 0.25))
    card.style.translate = `${(1 - arrive) * 60}vw 0`
  })
  rail.style.transform = `translateX(${-slide * cards[cards.length - 1].offsetLeft}px)`
  cards.forEach((card, index) => {
    const focus = Math.max(0, 1 - Math.abs(slide * (cards.length - 1) - index))
    card.style.setProperty('--focus', String(focus))
    card.toggleAttribute('data-on', focus > 0.6)
  })
}
