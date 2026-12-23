type Vector = [number, number, number]
export type Matrix = [Vector, Vector, Vector]

const START: Vector = [-5.7, -15.4, 13.7]
const MIDDLE: Vector = [-1.5, -9, 18.5]
const END: Vector = [0, -0.12, 19.2]
const TARGET_START: Vector = [0.2, -1.4, 0]
const TARGET_END: Vector = [0, -0.1, 0]
const FOCAL = 40 / 36
const SURFACE = 0.1

const lerp = (a: Vector, b: Vector, amount: number): Vector => a.map((value, axis) => value + (b[axis] - value) * amount) as Vector
const subtract = (a: Vector, b: Vector): Vector => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a: Vector, b: Vector): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: Vector, b: Vector): Vector => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: Vector): Vector => a.map((value) => value / Math.hypot(...a)) as Vector
const column = (matrix: Matrix, index: number): Vector => [matrix[0][index], matrix[1][index], matrix[2][index]]

function invert([a, b, c]: Matrix): Matrix {
  const determinant = dot(a, cross(b, c))
  const columns = [cross(b, c), cross(c, a), cross(a, b)]
  return [0, 1, 2].map((row) => columns.map((vector) => vector[row] / determinant)) as Matrix
}

const multiply = (a: Matrix, b: Matrix): Matrix => a.map((row) => [0, 1, 2].map((index) => dot(row, column(b, index)))) as Matrix

export function projection(time: number, width: number, height: number): Matrix {
  const eased = time * time * (3 - 2 * time)
  const position = lerp(lerp(START, MIDDLE, eased), lerp(MIDDLE, END, eased), eased)
  const forward = unit(subtract(lerp(TARGET_START, TARGET_END, eased), position))
  const right = unit(cross(forward, [0, eased, 1 - eased]))
  const down = cross(forward, right)
  const offset = subtract([0, 0, SURFACE], position)
  const toCamera = [right, down, forward].map((axis) => [axis[0], axis[1], dot(axis, offset)]) as Matrix
  const lens: Matrix = [[FOCAL * width, 0, width / 2], [0, FOCAL * width, height / 2], [0, 0, 1]]
  return multiply(lens, toCamera)
}

export function warp(from: number, to: number, width: number, height: number): Matrix {
  return multiply(projection(to, width, height), invert(projection(from, width, height)))
}

export function cssMatrix([a, b, c]: Matrix): string {
  const values = [a[0], b[0], 0, c[0], a[1], b[1], 0, c[1], 0, 0, 1, 0, a[2], b[2], 0, c[2]].map((value) => value / c[2])
  values[10] = 1
  return `matrix3d(${values.map((value) => value.toFixed(10)).join(',')})`
}
