const HOLD_MS = 1800
const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)'
const isCalm = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches

async function swapText(control: HTMLElement, label: HTMLElement, content: (Node | string)[]): Promise<void> {
  if (isCalm()) {
    label.replaceChildren(...content)
    return
  }
  label.style.display = 'inline-block'
  await label.animate({ opacity: [1, 0], transform: ['none', 'translateY(-60%)'] }, { duration: 140, easing: 'ease-in' }).finished
  const from = control.offsetWidth
  label.replaceChildren(...content)
  const to = control.offsetWidth
  control.animate({ width: [`${from}px`, `${to}px`] }, { duration: 320, easing: EASE })
  label.animate({ opacity: [0, 1], transform: ['translateY(60%)', 'none'] }, { duration: 320, easing: EASE })
}

async function confirmPress(control: HTMLElement): Promise<void> {
  if (control.hasAttribute('data-active')) return
  const label = control.querySelector<HTMLElement>('[data-label]')
  const before = label ? [...label.childNodes] : []
  control.setAttribute('data-active', '')
  if (label) await swapText(control, label, [control.dataset.done ?? ''])
  await new Promise((resolve) => setTimeout(resolve, HOLD_MS))
  if (label) await swapText(control, label, before)
  control.removeAttribute('data-active')
}

document.addEventListener('click', ({ target }) => {
  const control = target instanceof Element ? target.closest<HTMLElement>('[data-done]') : null
  if (control) void confirmPress(control)
})
