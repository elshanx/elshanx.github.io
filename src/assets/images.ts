import type { ImageMetadata } from 'astro'

const files = import.meta.glob<{ default: ImageMetadata }>('./**/*.{jpg,png,webp}', { eager: true })

export function image(key: string): ImageMetadata {
  const file = files[`./${key}`]
  if (!file) throw new Error(`Unknown image: ${key}`)
  return file.default
}
