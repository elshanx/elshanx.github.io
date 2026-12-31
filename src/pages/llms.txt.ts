import type { APIContext } from 'astro'
import { hireAz } from '../data/hire/az.ts'
import { hireEn } from '../data/hire/en.ts'
import { site as profile } from '../data/site.ts'
import { requireSite } from '../lib/site-url.ts'

export function GET({ site }: APIContext): Response {
  const url = (path: string): string => new URL(path, requireSite(site)).href
  const body = `# ${profile.fullName}

> ${profile.bio}

${hireEn.intro} ${hireEn.start}

## What I build

${hireEn.offers.map(({ slug, name, text }) => `- [${name}](${url(`${hireEn.path}#${slug}`)}): ${text}`).join('\n')}

## Pages

- [Hire me](${url(hireEn.path)}): services and how to start
- [Hire me in Azerbaijani](${url(hireAz.path)}): the same page in Azerbaijani
- [CV](${url('/cv/')}): experience and skills
- [Blog](${url('/blog/')}): posts about front-end work and tools

## Contact

${profile.links.map(({ label, href, display }) => `- [${label}](${href}): ${display}`).join('\n')}
- Phone and WhatsApp: ${profile.phone.display}

## Tools for agents

- [az-jobs-mcp](https://github.com/elshanx/az-jobs-mcp): MCP server that searches jobs on jobsearch.az, Glorri, Staffy and SmartJob. Unofficial, no login or API key.
- [az-jobs](https://az-jobs-chat.netlify.app): web app on top of the server that answers job questions from jobsearch.az
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
