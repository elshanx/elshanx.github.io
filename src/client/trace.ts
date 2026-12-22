import { route } from '../lib/route.ts'
import { filledAt, stopX, traceLine } from '../lib/trace.ts'
import type { TraceShape } from '../lib/trace.ts'

const SVG = 'http://www.w3.org/2000/svg'
const NARROW = 140
const READING_LINE = 0.6

function add(svg: SVGSVGElement, name: 'path' | 'rect', attributes: Record<string, string | number>): SVGElement {
  const element = document.createElementNS(SVG, name)
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, String(value)))
  svg.append(element)
  return element
}

function measure(frame: HTMLElement): { shape: TraceShape; offsets: number[] } | undefined {
  const { from = '', beside = '', stops = '' } = frame.dataset
  const start = frame.querySelector(from)?.getBoundingClientRect()
  const text = frame.querySelector(beside)?.getBoundingClientRect()
  if (!start || !text) return undefined
  const { top, width, height } = frame.getBoundingClientRect()
  const free = text.left
  const isNarrow = free < NARROW
  const startY = (start.left < free ? start.bottom + 64 : start.top + 20) - top
  const lanes: TraceShape['lanes'] = isNarrow ? [free * 0.4, free * 0.4] : [free * 0.38, free * 0.66]
  const marks = [...frame.querySelectorAll(stops)].map((stop) => stop.getBoundingClientRect().top - top + 14).filter((y) => y > startY + 60)
  return { shape: { width, startY, endY: height - 56, lanes, stops: marks }, offsets: isNarrow ? [0] : [-12, 0, 12] }
}

function bind(frame: HTMLElement): void {
  const svg = frame.querySelector<SVGSVGElement>('[data-trace]')
  if (!svg) return
  let update = (): void => undefined

  const draw = (): void => {
    const measured = measure(frame)
    if (!measured) return
    const { shape, offsets } = measured
    svg.replaceChildren()
    const lines = offsets.map((offset) => {
      const points = traceLine(shape, offset)
      const d = route(points, 9)
      add(svg, 'path', { class: 'track', d })
      return { points, wire: add(svg, 'path', { class: 'wire', d, pathLength: 1 }) }
    })
    const inner = offsets[offsets.length - 1]
    const size = offsets.length > 1 ? 11 : 7
    const pins = shape.stops.map((y, stop) => ({ y, pin: add(svg, 'rect', { class: 'pin', x: stopX(shape, stop) + inner - size / 2, y: y - size / 2, width: size, height: size }) }))

    update = () => {
      const read = scrollY / Math.max(document.documentElement.scrollHeight - innerHeight, 1)
      const y = innerHeight * (READING_LINE + (1 - READING_LINE) * read) - frame.getBoundingClientRect().top
      lines.forEach(({ points, wire }) => (wire.style.strokeDashoffset = String(1 - filledAt(points, y))))
      pins.forEach(({ y: at, pin }) => pin.classList.toggle('on', y >= at))
    }
    requestAnimationFrame(() => update())
  }

  const resized = new ResizeObserver(draw)
  resized.observe(frame)
  const start = frame.querySelector(frame.dataset.from ?? '')
  if (start) resized.observe(start)
  addEventListener('scroll', () => update(), { passive: true })
}

document.querySelectorAll<HTMLElement>('[data-from]').forEach(bind)
