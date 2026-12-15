const calm = matchMedia('(prefers-reduced-motion: reduce)')
const REACHED_REVEAL_LINE = '100000px 0px -10% 0px'

function revealSections(): void {
  const sectionOf = new Map<Element, Element>()
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        sectionOf.get(target)?.classList.add('is-in')
        observer.unobserve(target)
      }
    },
    { rootMargin: REACHED_REVEAL_LINE },
  )
  for (const section of document.querySelectorAll('section')) {
    const parts = [...section.querySelectorAll<HTMLElement>('[data-reveal]')]
    const [first] = parts
    if (!first) continue
    parts.forEach((part, index) => part.style.setProperty('--i', String(index)))
    if (first.getBoundingClientRect().top < innerHeight) {
      section.classList.add('is-in')
      continue
    }
    sectionOf.set(first, section)
    observer.observe(first)
  }
  document.documentElement.classList.add('reveal-on')
}

if (!calm.matches) revealSections()
