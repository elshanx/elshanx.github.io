export function telHref(digits: string): string {
  return `tel:+${digits}`
}

export function whatsappUrl(digits: string, text?: string): string {
  const message = text?.trim()
  const base = `https://wa.me/${digits}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

