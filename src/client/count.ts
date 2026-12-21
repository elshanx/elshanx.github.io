import { animate, inView } from 'motion'

const EASE = [0.2, 0.7, 0.2, 1] as const
const STAGGER = 0.08

function countUp(figure: HTMLElement, index: number): void {
  const target = Number(figure.dataset.count)
  const suffix = figure.dataset.suffix ?? ''
  const delay = index * STAGGER
  figure.textContent = `0${suffix}`
  figure.style.opacity = '0'
  inView(figure, () => {
    animate(figure, { opacity: [0, 1], y: [24, 0], filter: ['blur(8px)', 'blur(0px)'] }, { duration: 0.9, delay, ease: EASE })
    animate(0, target, {
      duration: 1.6,
      delay,
      ease: EASE,
      onUpdate: (latest) => (figure.textContent = `${Math.round(latest)}${suffix}`),
    })
  }, { amount: 'all' })
}

if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp)
}
