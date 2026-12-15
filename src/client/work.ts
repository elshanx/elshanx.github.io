import { clients } from '../data/clients.ts'
import type { LiveLaptop } from './laptop/live.ts'

const section = document.querySelector<HTMLElement>('#work')
const stage = document.querySelector<HTMLElement>('[data-stage]')
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-pick]')]
const stills = [...(stage?.querySelectorAll<HTMLElement>('picture') ?? [])]
const capable = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)')
const calm = matchMedia('(prefers-reduced-motion: reduce)')
let active = 0
let live: LiveLaptop | undefined
let wanted = false

export function select(index: number): void {
  if (!stage) return
  active = index
  buttons.forEach((button, n) => button.setAttribute('aria-pressed', String(n === index)))
  stills.forEach((still, n) => still.toggleAttribute('data-on', n === index))
  stage.dataset.active = String(index)
  stage.setAttribute('aria-label', `Laptop showing ${clients[index].display}`)
  live?.select(index)
}

function hasWebgl2(): boolean {
  const context = document.createElement('canvas').getContext('webgl2')
  context?.getExtension('WEBGL_lose_context')?.loseContext()
  return Boolean(context)
}

function goLive(target: HTMLElement): void {
  if (live || document.hidden || !hasWebgl2()) return
  const shots: string[] = JSON.parse(target.dataset.shots ?? '[]')
  const initial = active
  import('./laptop/live.ts')
    .then(({ startLive }) => startLive(target, shots, initial))
    .then((laptop) => {
      if (live || document.hidden) return laptop.stop()
      live = laptop
      if (active !== initial) laptop.select(active)
    })
    .catch(() => undefined)
}

buttons.forEach((button, index) => button.addEventListener('click', () => select(index)))

if (section && stage && capable.matches && !calm.matches) {
  const near = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      near.disconnect()
      wanted = true
      goLive(stage)
    },
    { rootMargin: '400px 0px' },
  )
  addEventListener('scroll', () => near.observe(section), { once: true, passive: true })
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return wanted && goLive(stage)
    live?.stop()
    live = undefined
  })
}
