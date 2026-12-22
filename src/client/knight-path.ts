import { scroll } from 'motion'

const FADE_MOVES = 8

function bind(board: SVGSVGElement): void {
  const squares = [...board.querySelectorAll<SVGRectElement>('.visited')]
  const trail = board.querySelector('polyline') as SVGPolylineElement
  const knight = board.querySelector('circle') as SVGCircleElement
  const stops = [...trail.points]
  const lastMove = stops.length - 1

  const show = (progress: number): void => {
    const move = progress * lastMove
    const index = Math.floor(move)
    const from = stops[index]
    const to = stops[Math.min(index + 1, lastMove)]
    const part = move - index

    squares.forEach((square, order) => square.toggleAttribute('data-off', progress === 0 || order > Math.round(move)))
    trail.style.strokeDashoffset = `${lastMove - move}`
    knight.setAttribute('cx', `${from.x + (to.x - from.x) * part}`)
    knight.setAttribute('cy', `${from.y + (to.y - from.y) * part}`)
    board.style.setProperty('--glow', `${Math.min(1, (lastMove - move) / FADE_MOVES)}`)
  }

  show(0)
  scroll(show, { target: board, offset: ['start 0.9', 'end 0.65'] })
}

if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll<SVGSVGElement>('[data-knight]').forEach(bind)
}
