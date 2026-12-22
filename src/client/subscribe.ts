import { track } from './analytics.ts'
import { INVITED, remember } from './memory.ts'

for (const form of document.querySelectorAll<HTMLFormElement>('[data-subscribe]')) {
  form.addEventListener('submit', () => {
    remember(INVITED, 'subscribed')
    track('newsletter_subscribed', { place: form.dataset.subscribe ?? '' })
    setTimeout(() => {
      form.hidden = true
      const note = form.nextElementSibling
      if (note) note.textContent = 'Almost done. Open the email I just sent you and confirm.'
    })
  })
}
