export interface ChipLayout {
  width: number
  height: number
  tools: string[]
  firstPin: number
  pinGap: number
  pinY: number
  chip: { x: number; y: number; width: number; height: number }
  sideRows: number[]
  topRows: number[]
  legGap: number
  outputs: number
  corner: number
}

export interface Wire {
  path: string
  start: number
  end: number
}

export interface Input extends Wire {
  tool: string
  x: number
}

export interface Leg {
  x: number
  y: number
}

const LEG = 12
const INPUT_SPREAD = 0.22
const INPUT_LENGTH = 0.38
const OUTPUT_START = 0.74
const OUTPUT_LENGTH = 0.18

export const CHIP_ON = 0.62

function inputPath(layout: ChipLayout, index: number): { path: string; leg: Leg } {
  const { tools, firstPin, pinGap, pinY, chip, sideRows, topRows, legGap, corner } = layout
  const x = firstPin + pinGap * index
  const fromEdge = Math.min(index, tools.length - 1 - index)
  const isLeft = index < tools.length / 2

  if (fromEdge < sideRows.length) {
    const y = sideRows[fromEdge]
    const edge = isLeft ? chip.x - LEG : chip.x + chip.width + LEG
    const turn = isLeft ? corner : -corner
    return {
      path: `M${x} ${pinY}V${y - corner}L${x + turn} ${y}H${edge}`,
      leg: { x: isLeft ? edge : edge - LEG, y: y - LEG / 2 },
    }
  }

  const topCount = tools.length - 2 * sideRows.length
  const target = chip.x + chip.width / 2 + (index - sideRows.length - (topCount - 1) / 2) * legGap
  const y = topRows[fromEdge - sideRows.length]
  const cut = Math.min(corner, Math.abs(target - x) / 2)
  const turn = target > x ? cut : -cut
  return {
    path: `M${x} ${pinY}V${y - cut}L${x + turn} ${y}H${target - turn}L${target} ${y + cut}V${chip.y - LEG}`,
    leg: { x: target - LEG / 2, y: chip.y - LEG },
  }
}

export function processor(layout: ChipLayout): { inputs: Input[]; outputs: Wire[]; legs: Leg[] } {
  const { tools, firstPin, pinGap, chip, height, legGap, outputs: count } = layout
  const bottom = chip.y + chip.height
  const middle = (count - 1) / 2

  const drawn = tools.map((tool, index) => {
    const start = (((index * 5) % tools.length) / tools.length) * INPUT_SPREAD
    const { path, leg } = inputPath(layout, index)
    return { leg, input: { tool, x: firstPin + pinGap * index, path, start, end: start + INPUT_LENGTH } }
  })

  const exits = Array.from({ length: count }, (_, index) => {
    const x = chip.x + chip.width / 2 + (index - middle) * legGap * 0.75
    const start = OUTPUT_START + (Math.abs(index - middle) / count) * 0.1
    return { leg: { x: x - LEG / 2, y: bottom }, wire: { path: `M${x} ${bottom}V${height}`, start, end: start + OUTPUT_LENGTH } }
  })

  return {
    inputs: drawn.map(({ input }) => input),
    outputs: exits.map(({ wire }) => wire),
    legs: [...drawn, ...exits].map(({ leg }) => leg),
  }
}
