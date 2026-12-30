import { analytics } from '../data/accounts.ts'
import { looksAutomated } from '../lib/automated.ts'
import { applyOwnerChoice, isOwner } from './owner.ts'

type Details = Record<string, string | number | boolean>

const waiting: [string, Details][] = []
let send: ((name: string, details: Details) => void) | undefined

export function track(name: string, details: Details = {}): void {
  if (send) send(name, details)
  else waiting.push([name, details])
}

async function start(): Promise<void> {
  const [{ default: posthog }] = await Promise.all([import('posthog-js'), import('posthog-js/dist/web-vitals')])
  const is_automated = looksAutomated({ innerWidth, innerHeight, outerWidth, screenHeight: screen.height })
  posthog.init(analytics.key, {
    api_host: analytics.host,
    ui_host: 'https://eu.posthog.com',
    defaults: '2026-08-30',
    cookieless_mode: 'always',
    person_profiles: 'never',
    capture_pageleave: true,
    capture_performance: { web_vitals: true, web_vitals_attribution: false },
    disable_session_recording: true,
    disable_surveys: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
    before_send: (event) => event && { ...event, properties: { ...event.properties, is_owner: isOwner(), is_automated } },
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
