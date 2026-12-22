import { deepEqual, equal, ok } from 'node:assert/strict'
import { test } from 'node:test'
import { skills as cvSkills } from '../data/experience.ts'
import { narrowBoard, wideBoard } from '../data/processor.ts'
import { skills } from '../data/skills.ts'
import { processor } from './processor.ts'
import type { Point } from './route.ts'

type Segment = [Point, Point]

const segments = (path: string): Segment[] => {
  const points = path.slice(1).split('L').map((pair) => pair.split(' ').map(Number) as Point)
  return points.slice(1).map((point, index) => [points[index], point])
}

const turn = ([ax, ay]: Point, [bx, by]: Point, [cx, cy]: Point): number => Math.sign((bx - ax) * (cy - ay) - (by - ay) * (cx - ax))

const cross = ([a, b]: Segment, [c, d]: Segment): boolean => turn(a, b, c) * turn(a, b, d) <= 0 && turn(c, d, a) * turn(c, d, b) <= 0 && turn(a, b, c) !== turn(a, b, d)

for (const [name, layout] of [['wide', wideBoard], ['narrow', narrowBoard]] as const) {
  const { modules, wires } = processor(layout)
  const tools = layout.banks.flatMap((bank) => bank.tools)

  test(`the ${name} board has one module per tool and all wires finish by the end of the scroll`, () => {
    equal(modules.length, tools.length)
    ok(wires.every(({ start, end }) => start >= 0 && end <= 1))
  })

  test(`no two wires touch on the ${name} board`, () => {
    const drawn = wires.map(({ path }) => segments(path))
    const touching = drawn.flatMap((wire, index) => drawn.slice(index + 1).flatMap((other, next) => (wire.some((one) => other.some((two) => cross(one, two))) ? [[index, index + 1 + next]] : [])))

    deepEqual(touching, [])
  })
}

test('every tool on the board is in the skills lists', () => {
  const known = [...skills, ...cvSkills].join(' ')
  ok(wideBoard.banks.flatMap(({ tools }) => tools).every((tool) => known.includes(tool)))
})
