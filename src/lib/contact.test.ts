import { test } from 'node:test'
import { equal } from 'node:assert/strict'
import { callLine, telHref, whatsappUrl } from './contact.ts'

const digits = '994517986771'
const baku = { city: 'Baku', timeZone: 'Asia/Baku', callHours: { from: 10, to: 20 } }
const open = (clock: string): string => `It's ${clock} in Baku. I pick up calls until 20:00.`
const closed = (clock: string): string => `It's ${clock} in Baku. I pick up calls from 10:00. WhatsApp works any time.`

test('tel link', () => equal(telHref(digits), 'tel:+994517986771'))

test('plain WhatsApp link without text', () => {
  equal(whatsappUrl(digits), 'https://wa.me/994517986771')
  equal(whatsappUrl(digits, '   '), 'https://wa.me/994517986771')
})

test('WhatsApp text is trimmed and encoded', () => {
  equal(whatsappUrl(digits, ' Salam & #1 ə? '), 'https://wa.me/994517986771?text=Salam%20%26%20%231%20%C9%99%3F')
  equal(whatsappUrl(digits, 'Привет \u{1F44B}'), 'https://wa.me/994517986771?text=%D0%9F%D1%80%D0%B8%D0%B2%D0%B5%D1%82%20%F0%9F%91%8B')
})

test('calls open at exactly 10:00', () => equal(callLine(new Date('2026-12-15T06:00:00Z'), baku), open('10:00')))
test('calls still open at 19:59', () => equal(callLine(new Date('2026-12-15T15:59:00Z'), baku), open('19:59')))
test('calls closed at exactly 20:00', () => equal(callLine(new Date('2026-12-15T16:00:00Z'), baku), closed('20:00')))
test('calls closed at midnight', () => equal(callLine(new Date('2026-12-15T20:00:00Z'), baku), closed('00:00')))
test('calls closed at 09:59', () => equal(callLine(new Date('2026-12-15T05:59:00Z'), baku), closed('09:59')))
