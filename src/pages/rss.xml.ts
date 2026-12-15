import rss from '@astrojs/rss'
import { getCollection } from 'astro:content'
import type { APIContext } from 'astro'
import { originalsNewestFirst, postVersion, visiblePosts } from '../lib/posts.ts'

export async function GET({ site }: APIContext): Promise<Response> {
  if (!site) throw new Error('Set site in astro.config.ts')
  const posts = originalsNewestFirst(visiblePosts(await getCollection('blog'), import.meta.env.DEV))
  return rss({
    title: 'Writing by Elshan Alkhabaz',
    description: 'Posts by Elshan Alkhabaz, front-end engineer in Baku.',
    site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postVersion(post).path,
    })),
  })
}
