import { animate, hover, press } from 'motion'

const SOFT = { type: 'spring', stiffness: 305, damping: 33 } as const
const PRESSABLE = '.btn, button'

function springTo(element: Element, scale: number) {
  animate(element, { scale }, SOFT)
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
}
