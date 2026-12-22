import { addRead, isRead, parseReads, shouldInvite } from '../lib/reading.ts'
import { track } from './analytics.ts'
import { INVITED, READS, recall, remember } from './memory.ts'

const IDLE_MS = 60_000
const SIGNS_OF_LIFE = ['scroll', 'pointermove', 'pointerdown', 'keydown', 'touchstart']

function isOnScreen(part: Element): boolean {
  const { top, bottom } = part.getBoundingClientRect()
  return top < innerHeight && bottom > 0
}

function invite(): void {
  const panel = document.querySelector<HTMLElement>('[data-invite]')
  if (!panel) return
  panel.hidden = false
  remember(INVITED, 'yes')
  track('newsletter_invited')
  panel.querySelector('[data-close]')?.addEventListener('click', () => {
    panel.hidden = true
    track('newsletter_closed')
  })
}

function follow(post: HTMLElement): void {
  const slug = post.dataset.post ?? ''
  const required = Number(post.dataset.readSeconds)
  const parts = [...post.querySelectorAll('.prose > *')]
  const seen = parts.map(() => 0)
  let seconds = 0
  let hasRead = false
  let lastSign = performance.now()

  SIGNS_OF_LIFE.forEach((name) => addEventListener(name, () => (lastSign = performance.now()), { passive: true }))

  const timer = setInterval(() => {
    if (document.hidden || performance.now() - lastSign > IDLE_MS) return
    seconds += 1
    parts.forEach((part, index) => (seen[index] += isOnScreen(part) ? 1 : 0))
    if (hasRead || !isRead({ seconds, parts: seen }, required)) return
    hasRead = true
    const reads = addRead(parseReads(recall(READS)), slug)
    remember(READS, JSON.stringify(reads))
    track('post_read', { post: slug, seconds })
    if (shouldInvite(reads, recall(INVITED) !== null)) invite()
  }, 1000)

  addEventListener('pagehide', ({ persisted }) => {
    track('post_time', { post: slug, seconds, finished: hasRead })
    if (!persisted) clearInterval(timer)
  })
}

document.querySelectorAll<HTMLElement>('[data-post]').forEach(follow)
