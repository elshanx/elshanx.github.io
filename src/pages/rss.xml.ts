import rss from '@astrojs/rss'
import { getCollection } from 'astro:content'
import type { APIContext } from 'astro'
import { originalsNewestFirst, postVersion, visiblePosts } from '../lib/posts.ts'
import { requireSite } from '../lib/site-url.ts'

export async function GET({ site }: APIContext): Promise<Response> {
  const posts = originalsNewestFirst(visiblePosts(await getCollection('blog'), import.meta.env.DEV))
  return rss({
    title: 'Writing by Elshan Alkhabaz',
    description: 'Posts by Elshan Alkhabaz, senior software engineer in Baku.',
    site: requireSite(site),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postVersion(post).path,
    })),
  })
}
