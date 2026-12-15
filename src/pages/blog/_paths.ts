import { getCollection } from 'astro:content'
import type { CollectionEntry } from 'astro:content'
import { postVersion, versionsOf, visiblePosts } from '../../lib/posts.ts'

type Post = CollectionEntry<'blog'>

export interface PostProps {
  entry: Post
  versions: Post[]
}

interface PostPath {
  params: { slug: string; lang?: string }
  props: PostProps
}

export async function postPaths(originals: boolean): Promise<PostPath[]> {
  const posts = visiblePosts(await getCollection('blog'), import.meta.env.DEV)
  return posts.flatMap((entry) => {
    const { slug, lang, isOriginal } = postVersion(entry)
    if (isOriginal !== originals) return []
    return [{ params: isOriginal ? { slug } : { slug, lang }, props: { entry, versions: versionsOf(posts, slug) } }]
  })
}
