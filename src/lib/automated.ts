export interface WindowSize {
  innerWidth: number
  innerHeight: number
  outerWidth: number
  screenHeight: number
}

export function looksAutomated({ innerWidth, innerHeight, outerWidth, screenHeight }: WindowSize): boolean {
  const zoom = outerWidth ? Math.min(1, outerWidth / innerWidth) : 1
  return innerHeight * zoom >= screenHeight
}
