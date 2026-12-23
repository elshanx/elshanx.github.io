const calm = matchMedia('(prefers-reduced-motion: reduce)')
const browserBar = matchMedia('(hover: none)').matches ? 100 : 0

function revealOnScroll(selector: string, options: IntersectionObserverInit = {}): void {
  const observer = new IntersectionObserver((entries) => {
    let step = 0
    for (const { isIntersecting, target, boundingClientRect } of entries) {
      const isPassed = boundingClientRect.bottom <= 0
      if ((!isIntersecting && !isPassed) || !(target instanceof HTMLElement)) continue
      observer.unobserve(target)
      target.classList.remove('is-waiting')
      if (isPassed) continue
      target.style.setProperty('--i', String(step++))
      target.classList.add('is-in')
    }
  }, options)
  for (const part of document.querySelectorAll(selector)) {
    if (part.getBoundingClientRect().top < innerHeight + browserBar) continue
    part.classList.add('is-waiting')
    observer.observe(part)
  }
}

function start(): void {
  revealOnScroll('[data-reveal]')
  revealOnScroll('[data-roll]', { rootMargin: '0px 0px -12% 0px', threshold: 0.6 })
}

if (!calm.matches) addEventListener('scroll', start, { once: true, passive: true })
