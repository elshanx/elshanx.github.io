import { animate } from 'motion'

const EASE: [number, number, number, number] = [0.65, 0, 0.35, 1]
const PAGE = '#000000'
let cover: HTMLElement | undefined

function insetOf(card: HTMLElement): string {
  const { top, right, bottom, left } = card.getBoundingClientRect()
  return `inset(${top}px ${innerWidth - right}px ${innerHeight - bottom}px ${left}px round 2px)`
}

async function expand(event: MouseEvent, link: HTMLAnchorElement): Promise<void> {
  const card = link.closest<HTMLElement>('.card')
  if (!card || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
  event.preventDefault()
  cover = document.createElement('div')
  cover.style.cssText = `position:fixed;inset:0;z-index:100;background:${getComputedStyle(card).backgroundColor}`
  cover.style.clipPath = insetOf(card)
  document.body.append(cover)
  const from = getComputedStyle(card).backgroundColor
  await animate(cover, { clipPath: [insetOf(card), 'inset(0px 0px 0px 0px round 0px)'], backgroundColor: [from, PAGE] }, { duration: 0.8, ease: EASE })
  location.assign(link.href)
}

if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll<HTMLAnchorElement>('a[data-expand]').forEach((link) => {
    link.addEventListener('click', (event) => void expand(event, link))
  })
  addEventListener('pageshow', () => cover?.remove())
}
