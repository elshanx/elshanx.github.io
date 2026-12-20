import { animate, inView } from 'motion'

const EASE = [0.2, 0.7, 0.2, 1] as const

function countUp(figure: HTMLElement): void {
  const target = Number(figure.dataset.count)
  const suffix = figure.dataset.suffix ?? ''
  figure.textContent = `0${suffix}`
  inView(figure, () => {
    animate(0, target, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (latest) => (figure.textContent = `${Math.round(latest)}${suffix}`),
    })
  }, { amount: 'all' })
}

if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp)
}
