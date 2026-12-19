import { test } from 'node:test'
import { equal } from 'node:assert/strict'
import { telHref, whatsappUrl } from './contact.ts'

const digits = '994517986771'

test('tel link', () => equal(telHref(digits), 'tel:+994517986771'))

test('plain WhatsApp link without text', () => {
  equal(whatsappUrl(digits), 'https://wa.me/994517986771')
  equal(whatsappUrl(digits, '   '), 'https://wa.me/994517986771')
})

test('WhatsApp text is trimmed and encoded', () => {
  equal(whatsappUrl(digits, ' Salam & #1 ə? '), 'https://wa.me/994517986771?text=Salam%20%26%20%231%20%C9%99%3F')
  equal(whatsappUrl(digits, 'Привет \u{1F44B}'), 'https://wa.me/994517986771?text=%D0%9F%D1%80%D0%B8%D0%B2%D0%B5%D1%82%20%F0%9F%91%8B')
})

