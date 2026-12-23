export type OwnerChoice = 'yes' | 'no'

export function ownerChoice(search: string): OwnerChoice | undefined {
  const value = new URLSearchParams(search).get('me')
  if (value === null) return undefined
  return value === 'no' ? 'no' : 'yes'
}

export function withoutOwnerChoice(href: string): string {
  const url = new URL(href)
  url.searchParams.delete('me')
  return url.href
}
