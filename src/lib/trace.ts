import type { Point } from './route.ts'

export interface TraceShape {
  width: number
  startY: number
  endY: number
  lanes: [number, number]
  stops: number[]
}

const laneOf = (stop: number): 0 | 1 => (Math.floor(stop / 2) % 2 === 0 ? 0 : 1)

export const stopX = ({ lanes }: TraceShape, stop: number): number => lanes[laneOf(stop)]

export function traceLine({ width, startY, endY, lanes, stops }: TraceShape, offset: number): Point[] {
  const jogs = stops.flatMap((y, index): Point[] => {
    if (index === 0 || laneOf(index) === laneOf(index - 1)) return []
    const [from, to] = [lanes[laneOf(index - 1)], lanes[laneOf(index)]]
    const at = (stops[index - 1] + y) / 2 - Math.sign(to - from) * offset
    return [[from + offset, at], [to + offset, at]]
  })
  const last = lanes[laneOf(Math.max(stops.length - 1, 0))] + offset
  return [[0, startY - offset], [lanes[0] + offset, startY - offset], ...jogs, [last, endY - offset], [width, endY - offset]]
}

export function filledAt(points: Point[], y: number): number {
  const parts = points.slice(1).map(([x, bottom], index) => {
    const [fromX, top] = points[index]
    const size = Math.abs(x - fromX) + bottom - top
    if (bottom === top) return { size, filled: y >= top ? size : 0 }
    return { size, filled: Math.min(Math.max(y - top, 0), size) }
  })
  const sum = (key: 'size' | 'filled'): number => parts.reduce((total, part) => total + part[key], 0)
  return sum('filled') / sum('size')
}
