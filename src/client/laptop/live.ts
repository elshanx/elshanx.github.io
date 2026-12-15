import type { Texture } from 'three'
import { BASE_YAW, createLaptopScene, loadScreenTexture } from './model.ts'

export interface LiveLaptop {
  select(index: number): void
  stop(): void
}

const EASE = 0.08
const LIMIT = 1.3
const KEY_STEP = 0.15
const DRAG_SPEED = 0.012
const SWEEP = { amplitude: 0.45, ms: 5000 }

let used = false
let swept = false

const clamp = (value: number): number => Math.max(-LIMIT, Math.min(LIMIT, value))

export async function startLive(stage: HTMLElement, shots: string[], initial: number): Promise<LiveLaptop> {
  const canvas = document.createElement('canvas')
  const laptop = createLaptopScene(canvas)
  let textures: Texture[]
  try {
    textures = await Promise.all(shots.map(loadScreenTexture))
  } catch (error) {
    laptop.dispose()
    throw error
  }
  let yaw = 0
  let target = 0
  let frame = 0
  let visible = false
  let stopped = false
  let sweepFrom: number | undefined
  let drag: { x: number; from: number } | undefined

  const fit = (): void => laptop.setSize(stage.clientWidth, stage.clientHeight, Math.min(devicePixelRatio, 2))
  const settled = (): boolean => sweepFrom === undefined && Math.abs(target - yaw) < 0.0005

  function tick(now: number): void {
    frame = 0
    if (sweepFrom !== undefined) {
      const progress = (now - sweepFrom) / SWEEP.ms
      target = progress < 1 ? SWEEP.amplitude * Math.sin(2 * Math.PI * progress) : 0
      if (progress >= 1) sweepFrom = undefined
    }
    yaw += (target - yaw) * EASE
    laptop.item.rotation.y = BASE_YAW + yaw
    laptop.render()
    if (!settled()) wake()
  }

  function wake(): void {
    if (!frame && visible && !stopped) frame = requestAnimationFrame(tick)
  }

  function use(): void {
    used = true
    sweepFrom = undefined
  }

  function turnTo(value: number): void {
    use()
    target = clamp(value)
    wake()
  }

  function onKey(event: KeyboardEvent): void {
    const step = event.key === 'ArrowRight' ? KEY_STEP : event.key === 'ArrowLeft' ? -KEY_STEP : 0
    if (!step) return
    event.preventDefault()
    turnTo(target + step)
  }

  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (!visible) {
      cancelAnimationFrame(frame)
      frame = 0
      return
    }
    if (!used && !swept) {
      swept = true
      sweepFrom = performance.now()
    }
    wake()
  })
  const resize = new ResizeObserver(() => {
    fit()
    laptop.render()
  })

  function stop(): void {
    if (stopped) return
    stopped = true
    cancelAnimationFrame(frame)
    view.disconnect()
    resize.disconnect()
    stage.removeEventListener('keydown', onKey)
    stage.removeAttribute('tabindex')
    canvas.remove()
    for (const texture of textures) texture.dispose()
    laptop.dispose()
  }

  canvas.setAttribute('aria-hidden', 'true')
  canvas.addEventListener('webglcontextlost', stop)
  canvas.addEventListener('pointerdown', (event) => {
    use()
    drag = { x: event.clientX, from: target }
    canvas.setPointerCapture(event.pointerId)
  })
  canvas.addEventListener('pointermove', (event) => {
    if (drag) turnTo(drag.from + (event.clientX - drag.x) * DRAG_SPEED)
  })
  canvas.addEventListener('pointerup', () => (drag = undefined))
  canvas.addEventListener('pointercancel', () => (drag = undefined))
  stage.tabIndex = 0
  stage.addEventListener('keydown', onKey)
  stage.append(canvas)
  laptop.setScreen(textures[initial])
  fit()
  laptop.render()
  requestAnimationFrame(() => (canvas.dataset.on = ''))
  view.observe(stage)
  resize.observe(stage)

  return {
    select(index) {
      if (stopped) return
      laptop.setScreen(textures[index])
      laptop.render()
      turnTo((index - 1) * 0.3)
    },
    stop,
  }
}
