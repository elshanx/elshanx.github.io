import Lenis from 'lenis'

if (matchMedia('(prefers-reduced-motion: no-preference)').matches) new Lenis({ autoRaf: true, anchors: true })
