import { animate, hover, press } from 'motion'

const SOFT = { type: 'spring', stiffness: 305, damping: 33 } as const
const MAGNET = { type: 'spring', stiffness: 220, damping: 18, mass: 0.6 } as const
const PRESSABLE = '.btn, button'
const REACH = 60
const PULL = 0.35
const MAX_X = 18
const MAX_Y = 12

const pulls = new Map<HTMLElement, { x: number; y: number }>()

function clamp(value: number, limit: number) {
  return Math.max(-limit, Math.min(limit, value))
}

function springTo(element: Element, scale: number) {
  animate(element, { scale }, SOFT)
}

function magnetize(event: PointerEvent) {
  for (const button of document.querySelectorAll<HTMLElement>(PRESSABLE)) {
    const pull = pulls.get(button) ?? { x: 0, y: 0 }
    const box = button.getBoundingClientRect()
    const dx = event.clientX - (box.left + box.width / 2 - pull.x)
    const dy = event.clientY - (box.top + box.height / 2 - pull.y)
    const near = Math.abs(dx) < box.width / 2 + REACH && Math.abs(dy) < box.height / 2 + REACH
    const next = near ? { x: clamp(dx * PULL, MAX_X), y: clamp(dy * PULL, MAX_Y) } : { x: 0, y: 0 }
    if (next.x === pull.x && next.y === pull.y) continue
    pulls.set(button, next)
    animate(button, next, MAGNET)
  }
}

if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  hover(PRESSABLE, (element) => {
    springTo(element, 1.03)
    return () => springTo(element, 1)
  })
  press(PRESSABLE, (element) => {
    springTo(element, 0.96)
    return () => springTo(element, 1)
  })
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    addEventListener('pointermove', magnetize, { passive: true })
  }
}
