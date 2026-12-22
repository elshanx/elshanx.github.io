const SETTLE_MS = 1000
const wide = matchMedia('(min-width: 768px)')

function loadRemaining(): void {
  document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((picture) => (picture.loading = 'eager'))
}

if (wide.matches) addEventListener('load', () => setTimeout(loadRemaining, SETTLE_MS), { once: true })
