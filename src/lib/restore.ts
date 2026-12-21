export const SCROLL_KEY = 'scroll:'

export const RESTORING = `sessionStorage.getItem('${SCROLL_KEY}' + location.pathname) && !location.hash && performance.getEntriesByType('navigation')[0]?.type !== 'navigate'`

export const HOLD = `if (${RESTORING}) {
  document.documentElement.style.visibility = 'hidden'
  setTimeout(() => document.documentElement.style.removeProperty('visibility'), 1500)
}`
