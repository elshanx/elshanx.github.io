import { site } from '../data/site.ts'
import { whatsappUrl } from '../lib/contact.ts'

for (const form of document.querySelectorAll<HTMLFormElement>('[data-whatsapp-form]')) {
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const text = form.querySelector('input')?.value
    window.open(whatsappUrl(site.phone.digits, text), '_blank', 'noopener')
  })
}
