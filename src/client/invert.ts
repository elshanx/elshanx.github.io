import { scroll } from 'motion'
import { TOKENS } from './palette.ts'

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
