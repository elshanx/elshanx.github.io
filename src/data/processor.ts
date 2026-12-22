import type { ChipLayout } from '../lib/processor.ts'

export const markings: string[] = ['Front-end processor', 'Running since 2020', 'Made in Azerbaijan']

export const wideChip: ChipLayout = {
  width: 1440,
  height: 640,
  tools: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Next.js', 'Astro', 'RxJS', 'Redux', 'Webpack', 'Storybook', 'Jest', 'Motion'],
  firstPin: 57,
  pinGap: 102,
  pinY: 62,
  chip: { x: 550, y: 270, width: 340, height: 270 },
  sideRows: [495, 435, 375, 315],
  topRows: [220, 185, 150],
  legGap: 48,
  outputs: 8,
  corner: 12,
}

export const narrowChip: ChipLayout = {
  width: 390,
  height: 600,
  tools: ['HTML', 'CSS', 'TypeScript', 'React', 'Angular', 'Next.js', 'Webpack', 'Jest'],
  firstPin: 27,
  pinGap: 48,
  pinY: 120,
  chip: { x: 101, y: 300, width: 188, height: 180 },
  sideRows: [430, 360],
  topRows: [250, 215],
  legGap: 34,
  outputs: 5,
  corner: 8,
}
