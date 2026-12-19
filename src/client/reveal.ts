const calm = matchMedia('(prefers-reduced-motion: reduce)')
const REACHED_REVEAL_LINE = '100000px 0px -10% 0px'

function revealParts(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      let step = 0
      for (const { isIntersecting, target, boundingClientRect } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue
        const onScreen = boundingClientRect.bottom > 0
        target.style.setProperty('--i', String(onScreen ? step++ : 0))
        target.classList.add('is-in')
        observer.unobserve(target)
      }
    },
    { rootMargin: REACHED_REVEAL_LINE },
  )
  for (const part of document.querySelectorAll('[data-reveal]')) {
    if (part.getBoundingClientRect().top < innerHeight) part.classList.add('is-in')
    else observer.observe(part)
  }
  document.documentElement.classList.add('reveal-on')
}

if (!calm.matches) revealParts()
