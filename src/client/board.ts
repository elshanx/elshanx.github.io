import { scroll } from 'motion'
import { cssMatrix, warp } from '../lib/board-camera.ts'
import { blend, loadOrder, nearest } from '../lib/frames.ts'

const PARALLEL = 6
const sources = Object.entries(import.meta.glob<string>('../assets/board/*.avif', { eager: true, query: '?url', import: 'default' }))
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url)

async function fetchFrame(url: string): Promise<Blob | null> {
  try {
    const response = await fetch(url)
    return response.ok ? await response.blob() : null
  } catch {
    return null
  }
}

interface Layer {
  canvas: HTMLCanvasElement
  parity: number
  shown?: number
  busy: boolean
}

async function refresh(layer: Layer, files: Map<number, Blob>, wanted: () => number, done: () => void): Promise<void> {
  const context = layer.canvas.getContext('2d')
  if (layer.busy || !context) return
  layer.busy = true
  const pick = (): number | undefined => nearest([...files.keys()].filter((index) => index % 2 === layer.parity), wanted())
  for (let next = pick(); next !== undefined && next !== layer.shown; next = pick()) {
    const picture = await createImageBitmap(files.get(next) as Blob).catch(() => null)
    if (!picture) {
      files.delete(next)
      continue
    }
    context.clearRect(0, 0, layer.canvas.width, layer.canvas.height)
    context.drawImage(picture, 0, 0, layer.canvas.width, layer.canvas.height)
    picture.close()
    layer.shown = next
    done()
  }
  layer.busy = false
}

function bind(board: HTMLElement): void {
  const layers = [...board.querySelectorAll('canvas')].map((canvas, parity): Layer => ({ canvas, parity, busy: false }))
  const files = new Map<number, Blob>()
  const last = sources.length - 1
  let playhead = 0

  const paint = (): void => {
    const weights = blend([layers[0].shown, layers[1].shown], playhead)
    const { clientWidth, clientHeight } = board
    layers.forEach(({ canvas, shown }, index) => {
      canvas.style.opacity = String(weights[index])
      if (shown !== undefined) canvas.style.transform = cssMatrix(warp(shown / last, playhead / last, clientWidth, clientHeight))
    })
    board.toggleAttribute('data-playing', layers.some(({ shown }) => shown !== undefined))
  }

  const update = (): void => {
    paint()
    layers.forEach((layer) => refresh(layer, files, () => playhead, paint))
  }

  const load = async (queue: number[]): Promise<void> => {
    for (let index = queue.shift(); index !== undefined; index = queue.shift()) {
      const file = await fetchFrame(sources[index])
      if (file) files.set(index, file)
      update()
    }
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const queue = loadOrder(sources.length)
      Array.from({ length: PARALLEL }, () => load(queue))
    },
    { rootMargin: '150% 0px' },
  )
  observer.observe(board)

  const show = (progress: number): void => {
    playhead = progress * last
    update()
  }
  scroll(show, { target: board, offset: ['start 0.88', 'end 0.98'] })
}

if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll<HTMLElement>('[data-board]').forEach(bind)
}
