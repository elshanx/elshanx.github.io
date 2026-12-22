# portfolio

Personal site of Elshan Alkhabaz, built with Astro.

- `pnpm dev` runs the site at http://localhost:4321
- `pnpm build` makes the static site in `dist/`
- `pnpm preview` serves the build
- `pnpm check` type-checks the project
- `pnpm lint` lints it
- `pnpm test` runs the unit tests
- `pnpm run pages` checks, builds and publishes the site to https://elshanx.github.io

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
