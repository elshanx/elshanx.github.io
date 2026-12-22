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
      'Can you build a site for my restaurant?',
      'My shop needs online orders...',
      'Our site is slow on phones. Can you fix it?',
      'I want customers to find us on Google...',
      'We need a site in Azerbaijani, Russian and English...',
      'Can you redesign our old website?',
      'I need a landing page for a new course...',
      'Can patients book appointments online?',
      'How much does a business site cost?',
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
      'Mağazama onlayn sifariş istəyirəm...',
      'Saytımız telefonda gec açılır. Baxa bilərsiniz?',
      'Müştərilər bizi Google-da tapmır...',
      'Köhnə saytımızı təzələmək istəyirik...',
      'Xəstələr qəbula saytdan yazılsın...',
    ],
  },
}
