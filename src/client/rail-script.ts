import { paintTone } from './page-tone.ts'
import { TOKENS } from './palette.ts'
import { poseRail } from './rail-pose.ts'
import { RESTORING, SCROLL_KEY } from '../lib/restore.ts'

export const railScript = `(() => {
  var __name = (target) => target
  const key = '${SCROLL_KEY}' + location.pathname
  const saved = Number(sessionStorage.getItem(key))
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const pin = document.querySelector('[data-rail]')
  const pose = ${poseRail}
  const paint = ${paintTone}
  const tokens = ${JSON.stringify(TOKENS)}
  const run = () => {
    if (!calm) pose(pin)
    paint(pin, tokens)
  }
  const settle = () => {
    run()
    document.documentElement.style.removeProperty('visibility')
    requestAnimationFrame(() => requestAnimationFrame(() => pin.setAttribute('data-settled', '')))
  }
  const restore = () => {
    scrollTo(0, saved)
    return Math.abs(scrollY - saved) < 2
  }
  history.scrollRestoration = 'manual'
  addEventListener('pagehide', () => sessionStorage.setItem(key, String(scrollY)))
  const settleAfterLayout = () => {
    const ready = new ResizeObserver(() => (ready.disconnect(), settle()))
    ready.observe(pin)
  }
  if (!(${RESTORING})) settleAfterLayout()
  else if (restore()) settle()
  else addEventListener('DOMContentLoaded', () => (restore(), settle()), { once: true })
  addEventListener('scroll', run, { passive: true })
  addEventListener('resize', run)
})()`
