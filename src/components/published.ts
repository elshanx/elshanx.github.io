import { getCollection } from 'astro:content'
import type { CollectionEntry } from 'astro:content'
import { visiblePosts } from '../lib/posts.ts'

export const published: CollectionEntry<'blog'>[] = visiblePosts(await getCollection('blog'), import.meta.env.DEV)
