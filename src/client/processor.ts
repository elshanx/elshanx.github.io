import { scroll } from 'motion'

const clamp = (value: number): number => Math.max(0, Math.min(1, value))

function bind(drawing: HTMLElement | SVGSVGElement): void {
  const wires = [...drawing.querySelectorAll<SVGPathElement>('.wire')].map((wire) => ({
    wire,
    start: Number(wire.dataset.start),
    end: Number(wire.dataset.end),
  }))
  const parts = [...drawing.querySelectorAll<HTMLElement | SVGGElement>('[data-at]')].map((part) => ({ part, at: Number(part.dataset.at) }))

  const show = (progress: number): void => {
    wires.forEach(({ wire, start, end }) => {
      const filled = clamp((progress - start) / (end - start))
      wire.style.strokeDashoffset = `${1 - filled}`
      wire.style.visibility = filled > 0 ? 'visible' : 'hidden'
    })
    parts.forEach(({ part, at }) => part.classList.toggle('on', progress > at))
  }

  wires.forEach(({ wire }) => (wire.style.strokeDasharray = '1 1'))
  show(0)
  scroll(show, { target: drawing, offset: ['start 0.88', 'end 0.66'] })
}

if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll<HTMLElement | SVGSVGElement>('[data-processor]').forEach(bind)
}
