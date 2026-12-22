import { box, route, turns } from './route.ts'
import type { Point } from './route.ts'

export interface Bank {
  side: 'top' | 'left' | 'right'
  tools: string[]
  first: number
  step: number
  edge: number
  width: number
  height: number
  pinGap: number
  groupGap: number
  legGap: number
  near: number
  far: number
}

export interface BoardLayout {
  width: number
  height: number
  corner: number
  bus: number
  chip: { x: number; y: number; width: number; height: number }
  banks: Bank[]
  outputs: { count: number; legGap: number; fingerGap: number; near: number; step: number }
  capacitors: Point[]
  holes: Point[]
}

export interface Wire {
  path: string
  start: number
  end: number
}

export interface Module {
  tool: string
  x: number
  y: number
  width: number
  height: number
  legs: string
  at: number
}

const LEG = 7
export const CHIP_LEG = 10
export const FINGER = 46
export const CHIP_ON = 0.58
const INPUT_SPREAD = 0.2
const INPUT_LENGTH = 0.34
const OUTPUT_START = 0.76
const OUTPUT_LENGTH = 0.14

const offsets = (count: number, gap: number): number[] => Array.from({ length: count }, (_, index) => (index - (count - 1) / 2) * gap)

const range = (count: number): number[] => Array.from({ length: count }, (_, index) => index)

function moduleLegs({ side, width, height }: Bank, x: number, y: number): string {
  const isTop = side === 'top'
  const size = isTop ? width : height
  const count = Math.floor(size / (isTop ? 13 : 11))
  return range(count)
    .map((index) => ((index + 0.5) * size) / count - 3)
    .map((at) => (isTop ? box(x + at, y - LEG, 6, height + 2 * LEG) : box(x - LEG, y + at, width + 2 * LEG, 6)))
    .join('')
}

function bankOf(bank: Bank, { chip, bus, corner, width }: BoardLayout): { modules: Module[]; wires: Wire[]; legs: string } {
  const { side, tools, first, step, edge, pinGap, groupGap, legGap, near, far } = bank
  const isTop = side === 'top'
  const outward = side === 'right' ? 1 : -1
  const depth = side === 'right' ? width - edge - bank.width : edge
  const start = side === 'right' ? depth - LEG : depth + (isTop ? bank.height : bank.width) + LEG
  const face = { top: chip.y, left: chip.x, right: chip.x + chip.width }[side]
  const end = face + outward * CHIP_LEG
  const middle = isTop ? chip.x + chip.width / 2 : chip.y + chip.height / 2
  const at = (along: number, across: number): Point => (isTop ? [along, across] : [across, along])

  const groups = offsets(tools.length, groupGap)
  const pins = tools.flatMap((_, index) => offsets(bus, pinGap).map((pin) => first + index * step + (isTop ? bank.width : bank.height) / 2 + pin))
  const targets = groups.flatMap((group) => offsets(bus, legGap).map((leg) => middle + group + leg))
  const bends = turns(pins, targets, end + outward * near, end + outward * far)
  const startOf = (index: number): number => (((index * 2) % tools.length) / tools.length + (index % 2) / (2 * tools.length)) * INPUT_SPREAD

  const wires = pins.map((pin, index) => {
    const begin = startOf(Math.floor(index / bus)) + (index % bus) * 0.006
    const points = [at(pin, start), at(pin, bends[index]), at(targets[index], bends[index]), at(targets[index], end)]
    return { path: route(points, corner), start: begin, end: begin + INPUT_LENGTH }
  })
  const modules = tools.map((tool, index) => {
    const [x, y] = at(first + index * step, depth)
    return { tool, x, y, width: bank.width, height: bank.height, legs: moduleLegs(bank, x, y), at: startOf(index) }
  })
  const legs = targets
    .map((target) => (isTop ? box(target - 3, end, 6, CHIP_LEG) : box(Math.min(end, face), target - 3, CHIP_LEG, 6)))
    .join('')

  const outer = side === 'left' ? 0 : width
  const feeds = isTop
    ? []
    : modules.flatMap(({ x, y, height }) =>
        offsets(3, 15).map((gap) => ({
          path: route([[outer, y + height / 2 + gap], [side === 'left' ? x - LEG : x + bank.width + LEG, y + height / 2 + gap]], corner),
          start: 0,
          end: 0.12,
        })),
      )
  return { modules, wires: [...feeds, ...wires], legs }
}

export function processor(layout: BoardLayout): { modules: Module[]; wires: Wire[]; legs: string; fingers: string } {
  const { chip, height, corner, outputs } = layout
  const banks = layout.banks.map((bank) => bankOf(bank, layout))
  const center = chip.x + chip.width / 2
  const bottom = chip.y + chip.height
  const top = bottom + CHIP_LEG
  const half = (outputs.count - 1) / 2

  const exits = range(outputs.count).map((index) => {
    const fromMiddle = index - half
    const leg = center + fromMiddle * outputs.legGap
    const finger = center + fromMiddle * outputs.fingerGap
    const bend = top + outputs.near + (half - Math.abs(fromMiddle)) * outputs.step
    const start = OUTPUT_START + (Math.abs(fromMiddle) / outputs.count) * 0.08
    const points: Point[] = [[leg, top], [leg, bend], [finger, bend], [finger, height - FINGER]]
    return { leg, finger, wire: { path: route(points, corner), start, end: start + OUTPUT_LENGTH } }
  })

  return {
    modules: banks.flatMap(({ modules }) => modules),
    wires: [...banks.flatMap(({ wires }) => wires), ...exits.map(({ wire }) => wire)],
    legs: [...banks.map(({ legs }) => legs), ...exits.map(({ leg }) => box(leg - 3, bottom, 6, CHIP_LEG))].join(''),
    fingers: exits.map(({ finger }) => box(finger - outputs.fingerGap / 3, height - FINGER, (outputs.fingerGap * 2) / 3, FINGER)).join(''),
  }
}
