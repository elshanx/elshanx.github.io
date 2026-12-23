export function recall(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function remember(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    return
  }
}

export const READS = 'posts-read'
export const INVITED = 'newsletter-invited'
export const OWNER = 'owner'
