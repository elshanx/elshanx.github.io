import { animate, scroll } from 'motion'

const SPEED = 0.2
const moving = matchMedia('(hover: hover) and (min-width: 768px) and (prefers-reduced-motion: no-preference)').matches

function bind(wall: HTMLElement) {
  const columns = [...wall.children] as HTMLElement[]
  const travel = SPEED * (wall.clientHeight + innerHeight)

  columns.forEach((column, index) => {
    const track = column.firstElementChild as HTMLElement
    const room = Math.max(0, track.offsetHeight - column.clientHeight)
    const rising = index % 2 === 1
    const distance = rising ? room : Math.min(travel, room)
    const path = rising ? [-distance, 0] : [0, -distance]
    scroll(animate(track, { y: path }, { ease: 'linear' }), { target: wall, offset: ['start end', 'end start'] })
  })
}

function bindAfterLayout(wall: HTMLElement) {
  const ready = new ResizeObserver(() => {
    ready.disconnect()
    bind(wall)
  })
  ready.observe(wall)
}

if (moving) {
  document.querySelectorAll<HTMLElement>('[data-drift]').forEach(bindAfterLayout)
}
