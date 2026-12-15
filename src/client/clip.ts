const motion = matchMedia('(prefers-reduced-motion: no-preference)')

for (const video of document.querySelectorAll<HTMLVideoElement>('video[data-clip]')) {
  if (!motion.matches) {
    video.controls = true
    continue
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => (video.controls = true))
      else video.pause()
    },
    { threshold: 0.5 },
  )
  observer.observe(video)
}
