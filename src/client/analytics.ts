import { analytics } from '../data/accounts.ts'
import { applyOwnerChoice, isOwner } from './owner.ts'

type Details = Record<string, string | number | boolean>

const waiting: [string, Details][] = []
let send: ((name: string, details: Details) => void) | undefined

export function track(name: string, details: Details = {}): void {
  if (send) send(name, details)
  else waiting.push([name, details])
}

async function start(): Promise<void> {
  const { default: posthog } = await import('posthog-js')
  posthog.init(analytics.key, {
    api_host: analytics.host,
    defaults: '2026-08-30',
    cookieless_mode: 'always',
    person_profiles: 'never',
    capture_pageleave: true,
    disable_session_recording: true,
    disable_surveys: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
    before_send: (event) => event && { ...event, properties: { ...event.properties, is_owner: isOwner() } },
  })
  send = (name, details) => void posthog.capture(name, details, { transport: 'sendBeacon' })
  waiting.splice(0).forEach(([name, details]) => send?.(name, details))
}

const isLiveSite = import.meta.env.PROD && location.origin === new URL(import.meta.env.SITE).origin

applyOwnerChoice()

if (isLiveSite && analytics.key) {
  const soon = (): void => void setTimeout(() => void start(), 200)
  if (document.readyState === 'complete') soon()
  else addEventListener('load', soon, { once: true })
}
