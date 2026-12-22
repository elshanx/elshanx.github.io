<a href="https://elshanx.github.io">
  <img src="docs/readme/site.webp" alt="A scroll through the site: the words Better call Elshan, the work timeline, the wall of websites, the blog and the front-end processor">
</a>

# elshanx.github.io

My portfolio: client websites, my own projects, work history and a blog. It is a static site built with Astro and hosted free on GitHub Pages.

**[Open the site](https://elshanx.github.io)** · [CV](https://elshanx.github.io/cv/) · [LinkedIn](https://www.linkedin.com/in/elshanx/)

<a href="https://elshanx.github.io/#work">
  <img src="docs/readme/work.jpg" alt="The client work wall: six columns of website screenshots, desktop and phone">
</a>

## Built with

| Tool | Used for |
|---|---|
| [Astro](https://astro.build) | Static pages, image optimization, sitemap and RSS |
| [TypeScript](https://www.typescriptlang.org) | Strict types for the content and the browser scripts |
| [Motion](https://motion.dev) | Scroll-linked animations, with a fallback for reduced motion |
| [Lenis](https://github.com/darkroomengineering/lenis) | Smooth scrolling |
| [Geist](https://vercel.com/font) | Typeface |

There is no UI framework. The animations are plain TypeScript in `src/client/`.

## Run it

```bash
pnpm install
pnpm dev
```

The site opens at http://localhost:4321.

| Command | What it does |
|---|---|
| `pnpm build` | Makes the static site in `dist/` |
| `pnpm preview` | Serves the build |
| `pnpm check` | Checks the types |
| `pnpm lint` | Lints the code |
| `pnpm test` | Runs the unit tests |
| `pnpm run pages` | Checks, builds and publishes to the `gh-pages` branch |

## Where things are

| Folder | Contents |
|---|---|
| `src/data/` | The site's text: jobs, projects, clients and services |
| `src/components/` | Page sections |
| `src/client/` | Animations and other browser code |
| `src/pages/` | Routes |

## Writing a post

Each post is a folder in `src/content/blog/`. The folder name is the address: `src/content/blog/one-site/` becomes `/blog/one-site/`.

1. Create `src/content/blog/<slug>/index.md`. This file is the original.
2. Start it with front matter:

   ```md
   ---
   title: One site in three languages
   description: One sentence for search results and the RSS feed.
   date: 2026-12-20
   topic: Websites
   lang: en
   draft: true
   ---
   ```

3. Write the post in Markdown under the front matter. `pnpm dev` shows drafts; the build leaves them out.
4. Set `draft: false` when the post is ready.

To add a translation, put `az.md` or `ru.md` next to `index.md`, with the same front matter in that language. It appears at `/blog/<slug>/az/` or `/blog/<slug>/ru/`, and every version links to the others. A translation shows only while its original is published.

## License

[MIT](LICENSE.md)
