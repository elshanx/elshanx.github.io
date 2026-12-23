import type { PageLang } from '../lib/types.ts'

interface ContactCopy {
  title: string
  label: string
  note: string
  send: string
  ideas: string[]
}

export const contact: Record<PageLang, ContactCopy> = {
  en: {
    title: 'Have a project in mind?',
    label: 'Write it here. It opens in WhatsApp.',
    note: 'Nothing is stored on this site. Your message goes straight to my WhatsApp.',
    send: 'Open in WhatsApp',
    ideas: [
      'I need a site for my clinic...',
      'My restaurant needs a site...',
      'I need online orders...',
      'Can you fix our slow site?',
      'Nobody finds us on Google...',
      'A site in three languages...',
      'Can you redesign our site?',
      'I need a landing page...',
      'Can patients book online?',
      'How much does a site cost?',
    ],
  },
  az: {
    title: 'Ağlınızda nəsə var?',
    label: 'Bura yazın, WhatsApp-da açılacaq.',
    note: 'Bu saytda heç nə saxlanmır. Mesaj birbaşa mənim WhatsApp-ıma gəlir.',
    send: 'WhatsApp-da aç',
    ideas: [
      'Klinikama sayt lazımdır...',
      'Restorana sayt neçəyə olar?',
      'Onlayn sifariş istəyirəm...',
      'Saytımız gec açılır...',
      'Bizi Google-da tapmırlar...',
      'Saytı təzələmək istəyirik...',
      'Qəbula saytdan yazılsınlar...',
    ],
  },
}
