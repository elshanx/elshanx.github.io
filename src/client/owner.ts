import { ownerChoice, withoutOwnerChoice } from '../lib/owner.ts'
import { OWNER, recall, remember } from './memory.ts'

export function isOwner(): boolean {
  return recall(OWNER) === 'yes'
}

export function applyOwnerChoice(): void {
  const choice = ownerChoice(location.search)
  if (!choice) return
  remember(OWNER, choice)
  history.replaceState(history.state, '', withoutOwnerChoice(location.href))
  alert(isOwner() ? 'Visits from this browser are now marked as mine.' : 'Visits from this browser are no longer marked as mine.')
}
