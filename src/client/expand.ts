import { TOKENS } from './palette.ts'

const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)'
const template = document.querySelector<HTMLTemplateElement>('#cv-cover')
let cover: HTMLElement | undefined

function insetOf(card: HTMLElement): string {
  const { top, right, bottom, left } = card.getBoundingClientRect()
  return `inset(${top}px ${innerWidth - right}px ${innerHeight - bottom}px ${left}px round 2px)`
}

function build(card: HTMLElement): HTMLElement {
  const sheet = document.createElement('div')
  sheet.setAttribute('aria-hidden', 'true')
  sheet.setAttribute('data-still', '')
  TOKENS.forEach(([name, dark]) => sheet.style.setProperty(name, dark))
  sheet.style.cssText += `position:fixed;inset:0;z-index:100;overflow:hidden;pointer-events:none;color-scheme:dark;color:var(--ink);background:${getComputedStyle(card).backgroundColor}`
  const content = document.createElement('div')
  content.style.opacity = '0'
  if (template) content.append(template.content.cloneNode(true))
  content.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'))
  content.querySelectorAll<HTMLElement>('.bar, .cv > :not(.top)').forEach(({ style }) => (style.visibility = 'hidden'))
  sheet.append(content)
  return sheet
}

async function expand(event: MouseEvent, link: HTMLAnchorElement): Promise<void> {
  const card = link.closest<HTMLElement>('.card')
  if (!card || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
  event.preventDefault()
  const from = getComputedStyle(card).backgroundColor
  cover = build(card)
  cover.style.clipPath = insetOf(card)
  document.body.append(cover)
  const content = cover.firstElementChild as HTMLElement
  const motions = [
    cover.animate({ clipPath: [insetOf(card), 'inset(0px 0px 0px 0px round 0px)'] }, { duration: 1200, easing: EASE, fill: 'forwards' }),
    cover.animate({ backgroundColor: [from, '#000000'] }, { duration: 700, easing: EASE, fill: 'forwards' }),
    content.animate(
      { opacity: [0, 1], translate: ['0 24px', '0 0'] },
      { duration: 700, delay: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
    ),
  ]
  await Promise.all(motions.map(({ finished }) => finished))
  sessionStorage.setItem('expand', '1')
  location.assign(link.href)
}

if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll<HTMLAnchorElement>('a[data-expand]').forEach((link) => {
    link.addEventListener('click', (event) => void expand(event, link))
  })
  addEventListener('pageshow', () => cover?.remove())
}
