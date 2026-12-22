import { readFileSync, writeFileSync } from 'node:fs'
import { site } from '../src/data/site.ts'

const HOME = 'https://elshanx.github.io'
const SANS = "font-family:'Helvetica Neue',Helvetica,Arial,sans-serif"
const MONO = 'font-family:Menlo,Consolas,monospace'
const [slug, out = `${slug}.html`] = process.argv.slice(2)
if (!slug) throw new Error('Usage: node scripts/email.ts <post-slug> [file]')

const page = readFileSync(`dist/blog/${slug}/index.html`, 'utf8')

function between(start: RegExp, end: string): string {
  const from = page.match(start)
  if (from?.index === undefined) throw new Error(`Not found in the built post: ${start}`)
  const at = from.index + from[0].length
  return page.slice(at, page.indexOf(end, at))
}

const STYLES: Record<string, string> = {
  p: `margin:0 0 20px;${SANS};font-size:17px;line-height:1.6;color:#161616`,
  h2: `margin:40px 0 12px;${MONO};font-size:20px;line-height:1.3;font-weight:400;text-transform:uppercase;color:#000000`,
  h3: `margin:28px 0 10px;${SANS};font-size:17px;line-height:1.4;font-weight:600;color:#000000`,
  ul: 'margin:0 0 20px;padding-left:22px',
  ol: 'margin:0 0 20px;padding-left:22px',
  li: `margin:0 0 8px;${SANS};font-size:17px;line-height:1.6;color:#161616`,
  a: 'color:#000000;text-decoration:underline',
  code: `${MONO};font-size:15px;background:#eeeeee;padding:1px 5px;word-break:break-word`,
  pre: `margin:0 0 20px;padding:16px;background:#161616;color:#dedede;${MONO};font-size:14px;line-height:1.5;white-space:pre-wrap;word-break:break-word`,
  blockquote: 'margin:0 0 20px;padding-left:20px;color:#595959',
}

function styled(html: string): string {
  const code = html.replace(/<pre[^>]*>([\s\S]*?)<\/pre>/g, (_, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').trimEnd()
    return `<pre>${text.replace(/^ +/gm, (gap) => '&nbsp;'.repeat(gap.length)).replace(/\n/g, '<br>')}</pre>`
  })
  return code
    .replace(/<(\w+)((?:\s[^>]*)?)>/g, (tag, name: string, rest: string) => {
      const href = rest.match(/href="([^"]*)"/)?.[1]
      const style = STYLES[name] ? ` style="${STYLES[name]}"` : ''
      if (name === 'img') return tag.replace(/(src=")\//, `$1${HOME}/`)
      return `<${name}${href ? ` href="${new URL(href, `${HOME}/blog/${slug}/`).href}"` : ''}${style}>`
    })
    .replace(/\n\s*\n/g, '\n')
}

const title = between(/<meta property="og:title" content="/, '"').replace(` · ${site.fullName}`, '')
const prose = styled(between(/<div class="prose"[^>]*>/, '<a class="link back"').replace(/<\/div>\s*$/, ''))
const link = (href: string, label: string): string => `<a href="${href}" style="color:#dedede;text-decoration:underline">${label}</a>`
const profile = (label: string): string => site.links.find((item) => item.label === label)?.href ?? HOME

const email = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;margin:0 auto;table-layout:fixed;border-collapse:collapse">
<tr><td style="padding:0;background:#161616"><a href="${HOME}/blog/"><img src="${HOME}/email/masthead.png" width="600" alt="${site.blogTitle}" style="display:block;width:100%;height:auto;border:0;color:#dedede;${SANS};font-size:32px"></a></td></tr>
<tr><td style="padding:44px 32px 24px;background:#ffffff">
<h1 style="margin:0 0 28px;${SANS};font-size:34px;line-height:1.12;font-weight:400;letter-spacing:-0.8px;color:#000000">${title}</h1>
${prose}
<p style="margin:36px 0 20px"><a href="${HOME}/blog/${slug}/" style="display:inline-block;padding:14px 22px;background:#000000;color:#ffffff;${SANS};font-size:16px;font-weight:500;text-decoration:none">Read it on the site</a></p>
</td></tr>
<tr><td style="padding:28px 32px;background:#000000;${SANS};font-size:14px;line-height:1.7;color:#a3a3a3">${site.fullName}, ${site.city}<br>${link(HOME, 'Site')} &nbsp; ${link(profile('LinkedIn'), 'LinkedIn')} &nbsp; ${link(profile('GitHub'), 'GitHub')}</td></tr>
</table>`

writeFileSync(out, email.replace(/\n\s+/g, '\n'))
console.log(out, `${Math.round(email.length / 1024)} KB`)
