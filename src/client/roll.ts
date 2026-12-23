const observer = new IntersectionObserver(
  (entries) => {
    let step = 0
    for (const { isIntersecting, target, boundingClientRect } of entries) {
      const isPassed = boundingClientRect.bottom <= 0
      if ((!isIntersecting && !isPassed) || !(target instanceof HTMLElement)) continue
      observer.unobserve(target)
      target.style.setProperty('--i', String(isPassed ? 0 : step++))
      target.classList.add('is-rolled')
    }
  },
  { rootMargin: '0px 0px -12% 0px', threshold: 0.6 },
)

document.querySelectorAll('[data-roll]').forEach((figure) => observer.observe(figure))
