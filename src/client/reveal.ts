const calm = matchMedia('(prefers-reduced-motion: reduce)')
const REACHED_SCREEN_EDGE = '100000px 0px 0px 0px'

function revealParts(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      let step = 0
      for (const { isIntersecting, target, boundingClientRect } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue
        observer.unobserve(target)
        if (boundingClientRect.bottom <= 0) continue
        target.style.setProperty('--i', String(step++))
        target.classList.add('is-in')
      }
    },
    { rootMargin: REACHED_SCREEN_EDGE },
  )
  for (const part of document.querySelectorAll('[data-reveal]')) {
    if (part.getBoundingClientRect().top >= innerHeight) observer.observe(part)
  }
}

if (!calm.matches) revealParts()
