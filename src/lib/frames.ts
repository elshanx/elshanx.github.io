const COARSE = 8

export function loadOrder(count: number): number[] {
  const all = Array.from({ length: count }, (_, index) => index)
  return [...all.filter((index) => index % COARSE === 0), ...all.filter((index) => index % COARSE > 0)]
}

export function nearest(loaded: Iterable<number>, wanted: number): number | undefined {
  return [...loaded].reduce<number | undefined>(
    (best, index) => (best === undefined || Math.abs(index - wanted) < Math.abs(best - wanted) ? index : best),
    undefined,
  )
}

export function blend(shown: [number | undefined, number | undefined], playhead: number): [number, number] {
  const [even, odd] = shown
  if (odd === undefined) return [1, 0]
  if (even === undefined) return [0, 1]
  const amount = Math.max(0, Math.min(1, (playhead - even) / (odd - even)))
  return [1 - amount, amount]
}
