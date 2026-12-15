import { formatClock } from './time.ts'
import type { Site } from './types.ts'

const pad = (hour: number): string => `${String(hour).padStart(2, '0')}:00`

export function telHref(digits: string): string {
  return `tel:+${digits}`
}

export function whatsappUrl(digits: string, text?: string): string {
  const message = text?.trim()
  const base = `https://wa.me/${digits}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function callLine(now: Date, place: Pick<Site, 'city' | 'timeZone' | 'callHours'>): string {
  const clock = formatClock(now, place.timeZone)
  const hour = Number(clock.slice(0, 2))
  const { from, to } = place.callHours
  const lead = `It's ${clock} in ${place.city}.`
  return from <= hour && hour < to
    ? `${lead} I pick up calls until ${pad(to)}.`
    : `${lead} I pick up calls from ${pad(from)}. WhatsApp works any time.`
}
