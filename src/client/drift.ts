import { animate, scroll } from 'motion'

const SPEED = 0.2

function bind(wall: HTMLElement) {
  const columns = [...wall.children] as HTMLElement[]
  const travel = SPEED * (wall.clientHeight + innerHeight)

  columns.forEach((column, index) => {
    const track = column.firstElementChild as HTMLElement
    const room = Math.max(0, track.offsetHeight - column.clientHeight)
    const distance = Math.min(travel, room)
    const path = index % 2 === 0 ? [0, -distance] : [-distance, 0]
    scroll(animate(track, { y: path }, { ease: 'linear' }), { target: wall, offset: ['start end', 'end start'] })
  })
}

if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll<HTMLElement>('[data-drift]').forEach(bind)
}
