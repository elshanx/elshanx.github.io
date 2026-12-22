type Token = [name: string, dark: string, light: string, shift: string]

export function paintTone(pin: HTMLElement, tokens: Token[]): void {
  const flipFrom = 0.46
  const flipTo = 0.54
  const root = document.documentElement
  const view = pin.querySelector<HTMLElement>('.sheet')?.offsetHeight ?? innerHeight
  const clamp = (value: number): number => Math.min(1, Math.max(0, value))
  const channels = (hex: string): number[] => [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16))
  const progress = clamp((view - pin.getBoundingClientRect().bottom) / (view * 1.5))
  if (root.style.getPropertyValue('--tone') === String(progress)) return
  root.style.setProperty('--tone', String(progress))
  const flip = clamp((progress - flipFrom) / (flipTo - flipFrom))
  tokens.forEach(([name, dark, light, shift]) => {
    const to = channels(light)
    const amount = shift === 'fade' ? progress : flip
    const mixed = channels(dark).map((from, index) => Math.round(from + (to[index] - from) * amount))
    root.style.setProperty(name, `rgb(${mixed.join(' ')})`)
  })
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', root.style.getPropertyValue('--bg'))
  const isLight = progress > 0.5
  if (root.hasAttribute('data-light') === isLight) return
  root.toggleAttribute('data-light', isLight)
}
