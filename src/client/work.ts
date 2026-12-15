import { clients } from '../data/clients.ts'

const stage = document.querySelector<HTMLElement>('[data-stage]')
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-pick]')]
const stills = [...(stage?.querySelectorAll<HTMLElement>('picture') ?? [])]

export function select(index: number): void {
  if (!stage) return
  buttons.forEach((button, n) => button.setAttribute('aria-pressed', String(n === index)))
  stills.forEach((still, n) => still.toggleAttribute('data-on', n === index))
  stage.dataset.active = String(index)
  stage.setAttribute('aria-label', `Laptop showing ${clients[index].display}`)
}

buttons.forEach((button, index) => button.addEventListener('click', () => select(index)))
