import { getImage } from 'astro:assets'
import type { ImageMetadata } from 'astro'

const files = import.meta.glob<{ default: ImageMetadata }>('./**/*.{jpg,png,webp}', { eager: true })

export function image(key: string): ImageMetadata {
  const file = files[`./${key}`]
  if (!file) throw new Error(`Unknown image: ${key}`)
  return file.default
}

export async function webp(key: string, width?: number): Promise<string> {
  const { src } = await getImage({ src: image(key), width, format: 'webp' })
  return src
}

export const screenShot = (slug: string): Promise<string> => webp(`shots/${slug}.jpg`, 1440)

export async function cardImage(src: ImageMetadata): Promise<string> {
  const card = await getImage({ src, width: 1200, height: 630, fit: 'cover', format: 'jpeg' })
  return card.src
}
