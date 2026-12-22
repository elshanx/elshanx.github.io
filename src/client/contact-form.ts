import { contact } from '../data/contact.ts'
import { site } from '../data/site.ts'
import { whatsappUrl } from '../lib/contact.ts'

const HOLD_MS = 2400
const TYPE_MS = 40
const ERASE_MS = 18
const calm = matchMedia('(prefers-reduced-motion: reduce)')

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function shuffled<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

async function typeIdea(input: HTMLInputElement, idea: string): Promise<void> {
  if (calm.matches) {
    input.placeholder = idea
    return
  }
  while (input.placeholder) {
    input.placeholder = input.placeholder.slice(0, -1)
    await wait(ERASE_MS)
  }
  for (const letter of idea) {
    input.placeholder += letter
    await wait(TYPE_MS + Math.random() * 70)
  }
}

async function rotateIdeas(input: HTMLInputElement): Promise<void> {
  const ideas = shuffled(contact[document.documentElement.lang === 'az' ? 'az' : 'en'].ideas)
  for (let index = 1; ; index++) {
    await wait(HOLD_MS)
    if (input.value || document.activeElement === input) continue
    await typeIdea(input, ideas[index % ideas.length])
  }
}

for (const form of document.querySelectorAll<HTMLFormElement>('[data-whatsapp-form]')) {
  const input = form.querySelector('input')
  if (input) void rotateIdeas(input)
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    window.open(whatsappUrl(site.phone.digits, input?.value), '_blank', 'noopener')
  })
}
