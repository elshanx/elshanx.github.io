export type Point = [x: number, y: number]

const length = ([ax, ay]: Point, [bx, by]: Point): number => Math.abs(bx - ax) + Math.abs(by - ay)

const toward = ([ax, ay]: Point, [bx, by]: Point, distance: number): Point => [
  ax + Math.sign(bx - ax) * distance,
  ay + Math.sign(by - ay) * distance,
]

const format = ([x, y]: Point): string => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`

export function route(points: Point[], corner: number): string {
  const corners = points.filter((point, index) => index === 0 || length(points[index - 1], point) > 0.5)
  const cuts = corners.slice(1, -1).flatMap((point, index) => {
    const [before, after] = [corners[index], corners[index + 2]]
    const cut = Math.min(corner, length(before, point) / 2, length(point, after) / 2)
    return [toward(point, before, cut), toward(point, after, cut)]
  })
  return `M${[corners[0], ...cuts, corners[corners.length - 1]].map(format).join('L')}`
}

export function turns(from: number[], to: number[], near: number, far: number): number[] {
  const indexes = from.map((_, index) => index)
  const forward = indexes.filter((index) => to[index] > from[index])
  const back = indexes.filter((index) => to[index] <= from[index]).reverse()
  const step = (far - near) / Math.max(forward.length, back.length, 1)
  const order = new Map([...forward.entries(), ...back.entries()].map(([place, index]) => [index, place]))
  return indexes.map((index) => near + (order.get(index) ?? 0) * step)
}

export const box = (x: number, y: number, width: number, height: number): string => `M${format([x, y])}h${width}v${height}h${-width}z`
