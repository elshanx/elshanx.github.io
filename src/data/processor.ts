import type { Bank, BoardLayout } from '../lib/processor.ts'
import type { Point } from '../lib/route.ts'

export const markings: string[] = ['Front-end processor', 'Running since 2020', 'Made in Azerbaijan']

const wideSide: Omit<Bank, 'side' | 'tools'> = {
  first: 330,
  step: 112,
  edge: 85,
  width: 150,
  height: 62,
  pinGap: 9.5,
  groupGap: 63,
  legGap: 12.6,
  near: 34,
  far: 184,
}

const besideModules: Point[] = [0, 1, 2, 3].flatMap((row) => [103, 129, 1293, 1319].map((x): Point => [x, wideSide.first + row * wideSide.step + 78]))

export const wideBoard: BoardLayout = {
  width: 1440,
  height: 960,
  corner: 9,
  bus: 5,
  chip: { x: 550, y: 380, width: 340, height: 300 },
  banks: [
    {
      side: 'top',
      tools: ['React', 'Angular', 'Next.js', 'Astro', 'RxJS', 'Redux'],
      first: 232,
      step: 166,
      edge: 34,
      width: 146,
      height: 54,
      pinGap: 11,
      groupGap: 50,
      legGap: 10,
      near: 72,
      far: 252,
    },
    { side: 'left', tools: ['HTML', 'CSS', 'JavaScript', 'TypeScript'], ...wideSide },
    { side: 'right', tools: ['Webpack', 'Storybook', 'Jest', 'Motion'], ...wideSide },
  ],
  outputs: { count: 34, legGap: 9.4, fingerGap: 19, near: 44, step: 6 },
  capacitors: besideModules,
  holes: [[40, 40], [1400, 40], [40, 900], [1400, 900]],
}

const narrowSide: Omit<Bank, 'side' | 'tools'> = {
  first: 197,
  step: 68,
  edge: 11,
  width: 74,
  height: 44,
  pinGap: 9,
  groupGap: 68,
  legGap: 9,
  near: 3,
  far: 3,
}

export const narrowBoard: BoardLayout = {
  width: 390,
  height: 560,
  corner: 6,
  bus: 4,
  chip: { x: 107, y: 180, width: 176, height: 214 },
  banks: [
    {
      side: 'top',
      tools: ['React', 'Angular', 'Next.js'],
      first: 27,
      step: 115,
      edge: 14,
      width: 106,
      height: 42,
      pinGap: 9,
      groupGap: 52,
      legGap: 11,
      near: 30,
      far: 86,
    },
    { side: 'left', tools: ['HTML', 'CSS', 'TypeScript'], ...narrowSide },
    { side: 'right', tools: ['Webpack', 'Storybook', 'Jest'], ...narrowSide },
  ],
  outputs: { count: 16, legGap: 10, fingerGap: 18, near: 18, step: 6 },
  capacitors: [],
  holes: [[28, 500], [362, 500]],
}
