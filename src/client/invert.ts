import { scroll } from 'motion'

type Shift = 'fade' | 'flip'

const TOKENS: [string, string, string, Shift][] = [
  ['--bg', '#000000', '#ffffff', 'fade'],
  ['--surface', '#0d0d0d', '#f2f2f2', 'fade'],
  ['--disabled', '#1f1f1f', '#e6e6e6', 'fade'],
  ['--rule-color', '#333333', '#c4c4c4', 'fade'],
  ['--ink', '#ffffff', '#000000', 'flip'],
  ['--muted', '#7a7a7a', '#6b6b6b', 'flip'],
  ['--accent', '#ffffff', '#000000', 'flip'],
  ['--accent-ink', '#000000', '#ffffff', 'flip'],
  ['--accent-hover', '#d4d4d4', '#2b2b2b', 'flip'],
  ['--accent-press', '#a8a8a8', '#555555', 'flip'],
  ['--hover-muted', '#555555', '#9a9a9a', 'flip'],
]

const FLIP_FROM = 0.46
const FLIP_TO = 0.54
const root = document.documentElement
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
const pin = document.querySelector<HTMLElement>('[data-rail]')

const channels = (hex: string): number[] => [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16))
const clamp = (value: number): number => Math.min(1, Math.max(0, value))

function mix(dark: string, light: string, amount: number): string {
  const [from, to] = [channels(dark), channels(light)]
  return `rgb(${from.map((value, index) => Math.round(value + (to[index] - value) * amount)).join(' ')})`
}

const mixers = TOKENS.map(([name, dark, light, shift]) => (progress: number): void => {
  const amount = shift === 'fade' ? progress : clamp((progress - FLIP_FROM) / (FLIP_TO - FLIP_FROM))
  root.style.setProperty(name, mix(dark, light, amount))
})

function paint(progress: number): void {
  mixers.forEach((apply) => apply(progress))
  const light = progress > 0.5
  if (root.hasAttribute('data-light') === light) return
  root.toggleAttribute('data-light', light)
  themeColor?.setAttribute('content', light ? '#ffffff' : '#000000')
}

if (pin) scroll(paint, { target: pin, offset: ['end end', 'end -50%'] })
