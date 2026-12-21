import { scroll } from 'motion'

const root = document.documentElement
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
const pin = document.querySelector<HTMLElement>('[data-rail]')
let timer = 0

function setLight(light: boolean): void {
  if (root.hasAttribute('data-light') === light) return
  root.setAttribute('data-turning', '')
  root.toggleAttribute('data-light', light)
  themeColor?.setAttribute('content', light ? '#ffffff' : '#000000')
  clearTimeout(timer)
  timer = window.setTimeout(() => root.removeAttribute('data-turning'), 750)
}

if (pin) scroll((progress: number) => setLight(progress > 0.5), { target: pin, offset: ['end end', 'end center'] })
