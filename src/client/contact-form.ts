import { messageIdeas } from '../data/message-ideas.ts'
import { site } from '../data/site.ts'
import { whatsappUrl } from '../lib/contact.ts'

const IDEA_MS = 3000

function shuffled<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function rotateIdeas(input: HTMLInputElement): void {
  const ideas = shuffled(messageIdeas)
  let index = 0
  setInterval(() => {
    if (input.value || document.activeElement === input) return
    index = (index + 1) % ideas.length
    input.placeholder = ideas[index]
  }, IDEA_MS)
}

for (const form of document.querySelectorAll<HTMLFormElement>('[data-whatsapp-form]')) {
  const input = form.querySelector('input')
  if (input) rotateIdeas(input)
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    window.open(whatsappUrl(site.phone.digits, input?.value), '_blank', 'noopener')
  })
}
