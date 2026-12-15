# Portfolio "dark room" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Next.js app on branch `dark-room` with a static Astro 7 site: the dark-room home page with one-tap Call and WhatsApp, client sites on a 3D laptop (desktop) or as still pictures (everywhere else), LinkedIn recommendations, a Markdown blog whose posts can have Azerbaijani and Russian versions, three case studies, a printable CV and full SEO.

**Architecture:** Astro static output, TypeScript strict, no UI framework. Typed content lives in `src/data/`, blog posts in `src/content/blog/`, and every piece of logic that can be pure lives in `src/lib/` with node:test tests beside it. Browser code is plain TypeScript in `src/client/`, loaded from Astro `<script>` tags; three.js arrives only through a dynamic import behind a desktop gate. Pictures made outside the code (client-site captures, laptop stills, link-preview cards) come from scripts in `scripts/` that drive the global `agent-browser` CLI; they are committed as sources under `src/assets/`, and Astro's image service makes AVIF and WebP at build.

**Tech Stack:** Astro 7.5.1, TypeScript 6.0.3, three 0.187.0, @fontsource-variable/geist 5.3.1, lenis 1.3, @astrojs/rss 4.0.20, @astrojs/sitemap 3.7.8, @astrojs/check 0.9.12, ESLint 10 with typescript-eslint 8.76 and eslint-plugin-astro 3.2, node 24 (node:test with type stripping), pnpm 12.

**Spec:** `docs/superpowers/specs/2026-12-15-portfolio-dark-room-design.md`

## Global Constraints

Project
- Work on branch `dark-room`. Never touch `master` or `redesign`. Stage paths explicitly and never stage `.claude/`. When a task's verification passes, commit with a short, lowercase, imperative message (no body, no attribution lines) and `git push`.
- Code rules: explicit TypeScript types, no `any`, ES modules only, no code comments or docstrings, every source file (`.astro`, `.ts`, `.mjs`, `.css`) under 150 non-blank lines, code used twice is extracted once.
- Dependencies, exactly: runtime `astro@7.5.1`, `@astrojs/sitemap@3.7.8`, `@astrojs/rss@4.0.20`, `three@0.187.0`, `@fontsource-variable/geist@5.3.1`, `lenis@^1.3.30`; dev `@types/three@0.187.0`, `@types/node@^24`, `@astrojs/check@0.9.12`, `typescript@6.0.3`, `eslint@^10.17.0`, `@eslint/js@^10.0.1`, `typescript-eslint@^8.76.0`, `eslint-plugin-astro@^3.2.3`. Reasons for the ones the spec does not list: `@astrojs/check` and `typescript` run `astro check` (TypeScript 7 is outside the peer ranges of `@astrojs/check` and `typescript-eslint`, so 6.0.3); the ESLint packages run `pnpm lint`; `@types/node` types the scripts. Add `sharp` only if the build fails with `MissingSharp`. Add `@typescript-eslint/parser` only if lint cannot parse TypeScript in `.astro` files. Nothing else.
- No third-party requests at runtime: no CDN, web font service or analytics. Only links the visitor clicks leave the site.
- Facts: name **Elshan Alkhabaz** (never Akbarov); email `elshan.alkhabaz@icloud.com`; city Baku, Azerbaijan (never Tbilisi); phone `+994 51 798 67 71`, digits `994517986771`, `tel:+994517986771`, `https://wa.me/994517986771`; calls 10:00 to 20:00 Asia/Baku time, every day; Telegram `https://t.me/elshanx`. `dayag.az` (with g) is the domain, and DAYAQ (with q) is the brand and the slug `dayaq`. Both are correct.

Look (spec "Look" plus the design-taste-frontend house rules)
- Tokens: bg `#0a0d14`, surface `#131824`, ink `#e9edf3`, muted `#8891a1`, accent `#5a9bfc` (the Call action and focus rings only), accent ink `#0a0d14`. Dark only, no theme toggle.
- Type: `"Geist Variable"` only. Weight 300 for the name, 400 and 500 elsewhere. Monospace only inside `<pre>` and `<code>`. Running text 16px or larger, in full ink.
- Headlines two lines or fewer at 1440, 768 and 390; one `h1` per page; every section opens with a heading; statements (`<p>` or `<blockquote>` set large) at most 36px on desktop and 24px on a phone.
- Banned: eyebrows, index numbering (01, 02), thin rules and 1px boxes, gradients (including `mask-image` fades), shadows at rest, glass, emoji, tiny uppercase labels, icon cards, pill badges, styled accent words in headlines.
- Buttons have square corners and a flat fill, as in the mockup. The name is set at about 11vw; section headings are 40px on desktop.
- The site is English only: no Azərbaycanca link in the nav and no translated chrome. Only blog posts have az and ru versions.

Platform facts an implementer will not guess
- Astro 7 sets `compressHTML: 'jsx'` by default: whitespace between a text run and an inline tag on different source lines disappears. Keep runs like `Also <b>Diksiya</b>, speech courses` on one line, or join them with `{' '}`.
- Astro 7 compiles with a Rust compiler that rejects invalid HTML nesting, for example a `<div>` inside a `<p>`.
- Astro 7 renders Markdown with Sätteri. There is no remark or rehype plugin pipeline.
- `node --test` imports everything under `src/lib/` and `src/data/`. Those files must not import `astro:*` modules or image files, and must not use `import.meta.glob` or `import.meta.env`. `tsconfig.json` sets `erasableSyntaxOnly: true`, so `astro check` rejects enums, namespaces and parameter properties before node's type stripping crashes on them.
- `(hover: hover)` does not change with the window size. A phone check needs device emulation (`agent-browser set device "iPhone 14"`), not a narrow desktop window.

Inputs that are not in git (main checkout only; a worktree does not have them)
- Page mockup: `/Users/elshanx/dev/pet-projects/portfolio/.superpowers/brainstorm/43407-1797334042/content/dark-room-3.html`. Section copy is at lines 145–241, the laptop script at lines 280–418.
- Recommendations layout: `/Users/elshanx/dev/pet-projects/portfolio/.superpowers/brainstorm/43407-1797334042/content/fonts.html`, markup lines 228–250, CSS lines 67–73 and 148–149.
- Portrait without metadata (1024×1024, md5 `afd8723396f03e2ad9cb7b9c72cd794c`): `/Users/elshanx/dev/pet-projects/portfolio/.superpowers/brainstorm/43407-1797334042/content/photo.jpg`.
- Art direction sheet: `/Users/elshanx/dev/pet-projects/portfolio/.taste-skill/direction.json`. `inspect.mjs` reads it from `.taste-skill/` in the current folder, so in a worktree copy it there first; without it the `--allow font-not-dealt` flags below test nothing.
- Take copy and proportions from the mockups, nothing else. They are a fixed 1440px page scaled with a transform: do not copy their absolute positions, their `mask-image` fade, their CDN import of three or their auto-advance.

Tools
- Browser checks use `agent-browser`. Once per task run `S=$(agent-browser session id --scope worktree --prefix task)`, pass `--session $S` on every command, and finish with `agent-browser --session $S close`. Useful commands: `set viewport W H [scale]`, `set device "iPhone 14"`, `set media dark reduced-motion`, `snapshot -i`, `eval --stdin`, `network requests --filter <text>`, `network route <pattern> --abort`, `errors`, `vitals`, `a11y`, `screenshot`, `diff screenshot --baseline <file>`.
- Checks of the built site run on `pnpm build && pnpm preview` (http://localhost:4321) unless a step says `pnpm dev`. Start servers in the background and stop them at the end of the task.
- Design gate scripts: `/Users/elshanx/.claude/skills/design-taste-frontend/scripts/lint.mjs` and `inspect.mjs`.
- Vercel previews of this branch fail until the Vercel project is switched to Astro (a spec open item). Do not change Vercel settings.

## Review Focus

1. **The live 3D layer fails or stops** (its chunk does not load, the WebGL context is lost, the tab is hidden): the still picture stays visible and correct, the stage keeps its 4:3 box, nothing jumps and no error reaches the console. Tests: Task 7, step 3.
2. **The call-hours line at its edges** (exactly 10:00, exactly 20:00, midnight in Baku) and the swap from the no-JS text "Baku, GMT+4" to the sentence: the right sentence each time and no layout shift in the hero. Tests: Task 3, steps 1 and 7.
3. **WhatsApp text** with Azerbaijani and Cyrillic letters, `&`, `#`, `?`, emoji, surrounding spaces, or nothing: the exact wa.me URL; without JavaScript the form opens a plain wa.me chat. Tests: Task 3, step 1, and Task 5, step 4.
4. **Blog versions that do not line up**: a translation with no original, a draft original with a finished translation, an unknown language file, zero published posts. The orphan and the draft's translation are not built; an unknown file fails the build with its name; with zero posts the home page has no Writing section, `/blog/` says "No posts yet." and the RSS feed is valid and empty. Tests: Task 8, steps 1 and 6.
5. **Client-site captures**: cookie banners, chat widgets, half-run entrance animations, unloaded lazy images, and Time Academy's student names, photos and scores. None of these may appear in a committed picture. Checks: Task 4, step 4.

## Rulings in this plan (builder's calls; Elshan can override)

- `content/` moves to `src/data/` and `lib/` to `src/lib/`: one `src/` tree, the Astro convention.
- Laptop stills are committed as JPEG sources in `src/assets/stills/`; `<Picture>` makes AVIF and WebP at 1x and 2x during the build. The spec said "committed under `public/`"; this plan updates that spec line.
- The live layer gate adds `(min-width: 1024px)` to the spec's gate, so a narrow desktop window gets the stills. This plan updates that spec line too.
- No auto-advance between projects (the mockup had one): it changes content under the reader (WCAG 2.2.2). The idle turn is one slow sweep of at most 5 seconds when the section first comes into view, and it stops for good at the first pointer or key input.
- The contact field has no `name` attribute. Without JavaScript, submitting opens a plain wa.me chat (the spec's fallback). With JavaScript, the script adds `?text=` encoded with `encodeURIComponent`.
- A translation takes its language from its file name (`az.md`, `ru.md`); its frontmatter `lang` is ignored.
- RSS lists originals only. Diksiya stays in the text line, not on the laptop.
- "Read both on LinkedIn" opens the LinkedIn profile, not the recommendations page, because that page asks visitors to sign in.
- Link-preview cards are HTML pages that the still script photographs (no satori). Per page type: the home card for `/`, `/cv/`, `/work/qaqash/` and the 404 page; the blog card for `/blog/` and posts; DAYAQ's still and frontpage's screenshot for their case studies.
- With zero published posts, the home Writing section is hidden and the nav keeps its Writing link.
- The qaqash clip (144 KB) is the home page's one moving picture: muted, looped, loaded only near the viewport, never autoplayed with reduced motion.

## File Structure

```
astro.config.ts          site URL from siteUrl(process.env); sitemap (Task 11)
tsconfig.json  eslint.config.mjs  package.json  pnpm-workspace.yaml  .gitignore  README.md
src/
  data/                  typed content, pure: site, clients, experience, services, testimonials, projects, projects/*
  lib/                   pure helpers and their *.test.ts: types, time, site-url, contact, posts, schema, projects
  assets/                portrait.jpg, shots/, stills/, og/, work/, and images.ts (image(key) through import.meta.glob)
  styles/                tokens.css, base.css, prose.css, motion.css
  layouts/Base.astro     <html lang>, head, skip link, Nav, <main>, Footer
  components/            Nav, Footer, Hero, PostList, PostPage
  components/home/       Work, Experience, Services, Recommendations, OwnWork, Writing, Contact
  client/                browser code: clock, contact-form, clip, work, reveal, smooth, laptop/model, laptop/live
  content.config.ts      the blog collection
  content/blog/<slug>/   index.md (the original), az.md and ru.md (versions)
  pages/                 index, 404, cv, rss.xml.ts, robots.txt.ts, blog/index, blog/[slug]/index, blog/[slug]/[lang],
                         work/[slug], still/[slug] and still/card/[name] (both dev only)
public/                  favicon.svg, cv.pdf, work/qaqash.mp4
scripts/                 ab.ts (shared agent-browser runner), capture.ts, stills.ts, cv-pdf.ts
```

---

### Task 1: Astro replaces Next

**Files:**
- Delete: `app/` (with `app/icon.svg`), `components/`, `next.config.ts`, `AGENTS.md`, `eslint.config.mjs` (written again below)
- Move: `content/` → `src/data/`, `lib/` → `src/lib/`
- Create: `astro.config.ts`, `eslint.config.mjs`, `src/pages/index.astro` (temporary), `public/favicon.svg`
- Modify: `package.json`, `tsconfig.json`, `.gitignore`, `pnpm-workspace.yaml`, `README.md`, `lib/site-url.ts` and its test, `src/lib/projects.ts` (import path)

**Interfaces:**
- Produces: the scripts `pnpm dev | build | preview | check | lint | test`; `siteUrl(env: Record<string, string | undefined>): string` with the fallback `http://localhost:4321`.

- [ ] **Step 1: Check the start state.** Run `git branch --show-current && git status --short`. Expected: `dark-room`, then only `?? .claude/` and `?? .taste-skill/`.
- [ ] **Step 2: Change the test first.** In `lib/site-url.test.ts`, the fallback test expects `'http://localhost:4321'`. Run `node --test lib/site-url.test.ts`. Expected: FAIL, `'http://localhost:3000' !== 'http://localhost:4321'`.
- [ ] **Step 3: Change the fallback in `lib/site-url.ts`.** Run the same test. Expected: PASS.
- [ ] **Step 4: Remove Next and move the code.** `git rm -r -q app components next.config.ts AGENTS.md eslint.config.mjs`, `mkdir src` (git mv does not create it), `git mv content src/data`, `git mv lib src/lib`. In `src/lib/projects.ts` import `../data/projects.ts`. Delete the untracked `.next/`, `out/` and `next-env.d.ts` if present.
- [ ] **Step 5: Dependencies.** `pnpm remove next react react-dom eslint-config-next @types/react @types/react-dom`, then `pnpm add` the runtime packages and `pnpm add -D` the dev packages from Global Constraints. In `pnpm-workspace.yaml` keep `sharp: false` under `allowBuilds` and drop `unrs-resolver`. If the install reports other ignored build scripts, list each as `false` unless the build needs it.
- [ ] **Step 6: Config and the temporary page.**
  - `package.json` scripts: `dev` `astro dev`, `build` `astro build`, `preview` `astro preview`, `check` `astro check`, `lint` `eslint .`, `test` `node --test "src/**/*.test.ts"`.
  - `tsconfig.json`:
    ```json
    {
      "extends": "astro/tsconfigs/strict",
      "include": [".astro/types.d.ts", "**/*"],
      "exclude": ["dist"],
      "compilerOptions": { "noEmit": true, "allowImportingTsExtensions": true, "erasableSyntaxOnly": true }
    }
    ```
  - `eslint.config.mjs` exports `[{ ignores: ['dist/', '.astro/', '.superpowers/', '.taste-skill/'] }, js.configs.recommended, ...tseslint.configs.recommended, ...astro.configs.recommended]`, importing `@eslint/js`, `typescript-eslint` and `eslint-plugin-astro`.
  - `astro.config.ts`: `defineConfig({ site: siteUrl(process.env) })`.
  - `.gitignore`: replace `.next/`, `out/` and `next-env.d.ts` with `dist/`, `.astro/` and `.taste-skill/`.
  - `public/favicon.svg`: a 64×64 filled circle in `#5a9bfc` on transparent. No text, because SVG text depends on system fonts.
  - `src/pages/index.astro`: a minimal valid page with `<html lang="en">`, a `<title>` and `<h1>Elshan Alkhabaz</h1>`. Task 3 replaces it.
  - `README.md`: "Personal site of Elshan Alkhabaz, built with Astro." and the six scripts.
- [ ] **Step 7: Verify.** Run `pnpm test && pnpm check && pnpm lint && pnpm build && grep -c "Elshan Alkhabaz" dist/index.html`. Expected: every moved test passes (time, site-url, projects, timeline, content), 0 check errors, 0 lint problems, the build completes, `1`.
- [ ] **Step 8: Commit.** `git add package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.json eslint.config.mjs astro.config.ts .gitignore README.md public src` (the `git rm` and `git mv` changes are already staged); `git status --short` must show `.claude/` as untracked. `git commit -m "replace next with astro" && git push`.

### Task 2: Content data

**Files:**
- Replace: `src/lib/types.ts`, `src/data/content.test.ts`
- Modify: `src/data/site.ts`, `src/data/projects.ts`, `src/data/projects/{dayaq,frontpage,qaqash}.ts`
- Create: `src/data/clients.ts`, `src/data/experience.ts`, `src/data/services.ts`, `src/data/testimonials.ts`
- Delete: `src/data/timeline.ts`, `src/lib/timeline.ts`, `src/lib/timeline.test.ts`, `public/work/dayaq.webp`

**Interfaces:**
- Produces, in `src/lib/types.ts` (every later task uses these names):
  ```ts
  export type Lang = 'en' | 'az' | 'ru'
  export interface ExternalLink { label: string; href: string; display: string }
  export interface Site {
    handle: string; fullName: string; role: string; intro: string; city: string; country: string
    timeZone: string; utcOffsetLabel: string; employer: string; employerRole: string; availability: string
    email: string; phone: { display: string; digits: string }; callHours: { from: number; to: number }
    links: ExternalLink[]; recommendationsUrl: string
  }
  export interface ClientSite {
    slug: string; name: string; summary: string; href: string; display: string; caseStudy?: string
    capture: { offset: number; hide: string[] }
  }
  export interface AlsoBuilt { name: string; note: string; href: string; display: string }
  export interface Job { company: string; role: string; place: string; years: string; dates: string; summary: string; highlights: string[] }
  export interface Service { name: string; note: string; detail: string }
  export interface Testimonial { name: string; title: string; relation: string; date: string; pull?: string; paragraphs: string[] }
  export interface CaseSection { heading: string; paragraphs: string[] }
  export interface Project {
    slug: string; title: string; period: string; role: string; summary: string; stack: string[]; inProgress: boolean
    media: { image: string; alt: string; video?: string }; links: ExternalLink[]; sections: CaseSection[]
  }
  export interface PostData { title: string; description: string; date: Date; updated?: Date; topic: string; lang: Lang; draft: boolean }
  ```
- Produces data exports: `site` (site.ts); `clients`, `alsoBuilt` (clients.ts); `jobs`, `cvHeadline`, `cvSummary`, `skills` (experience.ts); `services` (services.ts); `testimonials` (testimonials.ts); `projects`, `moreWork` (projects.ts). Image values are keys under `src/assets/` (for example `'stills/dayaq.jpg'`), resolved later by `image(key)`.

- [ ] **Step 1: Write the failing test.** Replace `src/data/content.test.ts` with:
  ```ts
  test('phone and contact facts', () => {
    equal(site.phone.digits, '994517986771'); equal(site.phone.display, '+994 51 798 67 71')
    equal(site.fullName, 'Elshan Alkhabaz'); equal(site.email, 'elshan.alkhabaz@icloud.com')
    deepEqual(site.callHours, { from: 10, to: 20 })
  })
  test('site links are email, GitHub, LinkedIn, Telegram in that order', () => {
    deepEqual(site.links.map(({ label }) => label), ['Email', 'GitHub', 'LinkedIn', 'Telegram'])
    equal(site.links[3].href, 'https://t.me/elshanx')
  })
  test('no retired name, city or link anywhere in the data', () => {
    const all = JSON.stringify({ site, clients, alsoBuilt, jobs, cvSummary, services, testimonials, projects, moreWork })
    doesNotMatch(all, /Akbarov|Tbilisi|gmail|fll\.az|dayaq\.vercel\.app/)
  })
  test('client sites in laptop order, DAYAQ on dayag.az', () => {
    deepEqual(clients.map(({ slug }) => slug), ['dayaq', 'manual-terapiya', 'time-academy'])
    equal(clients[0].href, 'https://www.dayag.az/')
  })
  test('four jobs, newest first, each with CV highlights', () => {
    deepEqual(jobs.map(({ company }) => company), ['PASHA Bank', 'AccessBank', 'Zazmic', 'Baku Creative Projects'])
    ok(jobs.every(({ highlights }) => highlights.length > 0))
  })
  test('two recommendations of three paragraphs, the pull quote taken from the text', () => {
    deepEqual(testimonials.map(({ name }) => name), ['Orkhan Huseynli', 'Galib Huseynzade'])
    ok(testimonials.every(({ paragraphs }) => paragraphs.length === 3))
    ok(testimonials[0].paragraphs[0].includes(testimonials[0].pull ?? 'missing'))
  })
  test('four services, each with a sentence', () => {
    equal(services.length, 4); ok(services.every(({ detail }) => detail.length > 20))
  })
  test('case studies keep their order, only qaqash is in progress, DAYAQ links dayag.az', () => {
    deepEqual(projects.map(({ slug }) => slug), ['dayaq', 'frontpage', 'qaqash'])
    deepEqual(projects.filter(({ inProgress }) => inProgress).map(({ slug }) => slug), ['qaqash'])
    equal(projects[0].links[0].href, 'https://www.dayag.az/')
  })
  ```
- [ ] **Step 2: Run `pnpm test`.** Expected: FAIL, the new data modules do not exist.
- [ ] **Step 3: Write the types and the data with this copy.**
  - `site`: handle `elshanx`; fullName `Elshan Alkhabaz`; role `Front-end engineer`; intro `Front-end engineer in Baku. I build fast websites and web apps for businesses, and payment software for banks.`; city `Baku`; country `Azerbaijan`; timeZone `Asia/Baku`; utcOffsetLabel `GMT+4`; employer `PASHA Bank`; employerRole `Software engineer`; availability `Open to freelance projects`; email and phone as in Global Constraints; callHours `{ from: 10, to: 20 }`; links Email (`mailto:`, display the address), GitHub (`https://github.com/elshanx`, `@elshanx`), LinkedIn (`https://www.linkedin.com/in/elshanx/`, `in/elshanx`), Telegram (`https://t.me/elshanx`, `@elshanx`); recommendationsUrl `https://www.linkedin.com/in/elshanx/` (the `/details/recommendations/` page asks visitors to sign in; the profile works without an account).
  - `clients` (all with `capture: { offset: 0, hide: [] }`; Task 4 sets real values):
    - `dayaq`, `DAYAQ`, `Home care in Baku. A site and admin panel in Azerbaijani, Russian and English.`, `https://www.dayag.az/`, `dayag.az`, caseStudy `dayaq`
    - `manual-terapiya`, `Manual Terapiya`, `A manual therapy center. Patients write to it on WhatsApp in one tap.`, `https://manualterapiya.az/`, `manualterapiya.az`
    - `time-academy`, `Time Academy`, `English and IELTS courses, with real results of past students.`, `https://timeacademy.az/`, `timeacademy.az`
  - `alsoBuilt`: `Diksiya Akademiyası`, `speech courses`, `https://diksiya.az/`, `diksiya.az`; `FIRST LEGO League Azerbaijan`, `live in 2023, then moved to firstlegoleague.org`, `https://www.firstlegoleague.org/`, `firstlegoleague.org`.
  - `cvHeadline`: `Front-End Engineer · Angular, TypeScript, RxJS, React · Banking & Payments`.
  - `cvSummary`: `Front-end engineer with 6 years of experience in Angular, React and TypeScript, 5 of them in banking. Built a 30+ module Angular platform that thousands of bank employees use daily, payment monitoring (AZIPS, SWIFT) and online onboarding, plus Web3 checkout for an NFT marketplace.`
  - `jobs` (company, role, place, years, dates, summary, then highlights word for word from the CV):
    - `PASHA Bank`, `Software Engineer`, `Baku, Azerbaijan`, `2023 to now`, `December 2023 – present`, `I lead the front-end of the onboarding app for business clients. I moved it to micro frontends and built a component library that 20+ developers use.`
      1. Lead front-end development of the bank's digital onboarding app for SME and Corporate & Investment Banking (CIB) clients, so business clients can open accounts fully online.
      2. Migrated large monolithic front-end apps to Micro Frontends with Webpack 5 Module Federation; each MFE shares dependencies with the host app without version conflicts.
      3. Architected a React and TypeScript UI component library, documented in Storybook and used by all 20+ front-end developers.
      4. Wrote multi-step onboarding forms in React and TypeScript, with client-side validation and REST API integration.
      5. Review code and set front-end standards for the team in Agile sprints with back-end, design and business teams.
    - `AccessBank`, `Software Engineer`, `Baku, Azerbaijan`, `2021 to 2023`, `December 2021 – December 2023`, `An operations platform with 30+ modules: payment monitoring, cards, terminals and compliance reports.`
      1. Developed the bank's internal operations platform in Angular, TypeScript and RxJS. It has 30+ modules for payments, compliance, lending and back office, and thousands of employees use it daily.
      2. Built monitoring tools for interbank payments through AZIPS, SWIFT and the low-value clearing system (XÖHKS), with live status counters, exception queues, postponed payment handling, PDF payment documents and Excel export.
      3. Created anti-money-laundering (goAML) reports with a rules-based validation engine covering 17 transaction types, and CRS/FATCA (W-8, W-9) forms for regulatory reporting.
      4. Added management screens for payment terminals, Visa and Mastercard card services, the corporate payment portal and MPay/eManat reconciliation.
      5. Added real-time progress for long-running jobs (tax payment files, credit bureau requests, card files) with SignalR.
      6. Implemented JWT authentication with token refresh, role-based permissions and a shared component library for all modules.
      7. Migrated the app from legacy MVC to Angular and added internationalization (i18n) in 3 languages (AZ, EN, RU).
    - `Zazmic`, `Front-End Engineer (contract, full-time)`, `Remote`, `2022 to 2023, remote`, `November 2022 – March 2023`, `A wine NFT marketplace with 40+ pages and card checkout.`
      1. Developed the React front-end of Winechain, a wine NFT marketplace (40+ pages), and its admin panel, in a multinational team.
      2. Built Web3 buy and sell flows with Web3.js and smart contracts (USDC allowance and NFT approval checks), Magic wallets and Ramp card top-ups.
      3. Wrote the card checkout where users redeem NFTs for physical bottles: saved cards, shipping, EU delivery options, VAT totals and storage plans.
      4. Added real-time notifications with Socket.IO, Redux Toolkit and Redux-Saga.
      5. Mentored teammates and reviewed their code; added Husky pre-commit linting and production feature flags.
    - `Baku Creative Projects`, `Front-End Developer`, `Baku, Azerbaijan`, `2020 to 2021`, `November 2020 – August 2021`, `Responsive websites and SEO.`
      1. Built responsive websites with HTML5, CSS3 and JavaScript, and improved their search rankings with SEO.
  - `skills`: TypeScript, JavaScript (ES6+), Angular, RxJS, Angular Material, HTML5, CSS3, SCSS, Flexbox, Responsive web design, React, Redux Toolkit, Redux-Saga, Next.js, Micro Frontends (Module Federation), Webpack, Storybook, Web3.js, Socket.IO, SignalR, Tailwind, Ant Design, Node.js, Express, NestJS, Prisma, PostgreSQL, MongoDB, Unit testing, Git, Jira, Agile.
  - `services` (name, note, detail; details 2–4 are drafts for Elshan's edit, list them in the final report):
    - `Business websites`, `in Azerbaijani, Russian and English`, `A site your customers find on Google and use on their phones, with calls and WhatsApp in one tap.`
    - `Web apps and admin panels`, `Next.js, Angular`, `Admin panels your team uses to publish news, prices and vacancies without calling a developer.`
    - `Speed and SEO fixes`, `for sites you have`, `I find what makes your site slow or hard to find on Google, then fix it.`
    - `Care after launch`, `monthly`, `Small changes, updates and checks every month, so the site keeps working.`
  - `testimonials`, word for word (source: `linkedin-recs.png` in the mockup folder):
    - `Orkhan Huseynli`; title `Software Engineer, Backend and Infrastructure`; relation `Senior to Elshan, did not manage him directly`; date `2026-12-12`; pull `He understands problems quickly and finds simple and effective ways to solve them.`; paragraphs:
      1. Elshan is an excellent software engineer who knows his craft well. He is fast, creative, and always has good ideas. He understands problems quickly and finds simple and effective ways to solve them.
      2. One thing I particularly like about Elshan is how well he uses the tools and resources available to him. He knows how to work efficiently, makes good use of shortcuts, and always looks for ways to save time without compromising quality.
      3. He takes ownership of his work, pays attention to details, and is easy to work with. I really enjoyed working with him and would be happy to work with him again. I highly recommend him.
    - `Galib Huseynzade`; title `Senior Software Engineer, FinTech`; relation `Worked with Elshan on a different team`; date `2026-12-07`; paragraphs:
      1. I had the pleasure of working with Elshan and can confidently say that he is a dedicated, hardworking, and highly responsible professional.
      2. Throughout our time working together, Elshan consistently demonstrated a strong work ethic, excellent teamwork skills, and a proactive approach to problem-solving. He is reliable, detail-oriented, and always willing to support his colleagues.
      3. I truly enjoyed working with Elshan and would highly recommend him to any team or organization looking for a committed and dependable professional.
  - `projects`: drop the `index` field (index numbers are banned) and the old media shape. DAYAQ media `{ image: 'stills/dayaq.jpg', alt: 'The DAYAQ site on a laptop' }` and link `{ label: 'Live site', href: 'https://www.dayag.az/', display: 'dayag.az' }`; frontpage media `{ image: 'work/frontpage.webp', alt: 'The frontpage reader view' }`; qaqash media `{ image: 'work/qaqash-poster.webp', alt: 'qaqash in the Mac notch', video: '/work/qaqash.mp4' }`. Other text stays.
  - `moreWork`: `devports` (`https://github.com/elshanx/devports`, display `A menu bar app for the dev servers on your ports`) and `devclean` (`https://github.com/elshanx/devclean`, display `Finds and deletes node_modules and .next folders`).
- [ ] **Step 4: Run `pnpm test && pnpm check`.** Expected: all tests pass, including `src/lib/projects.test.ts`; 0 errors.
- [ ] **Step 5: Commit.** `git add src public && git commit -m "add site content" && git push`.

### Task 3: Layout, nav, hero, footer and the contact helpers

**Files:**
- Create: `src/lib/contact.ts`, `src/lib/contact.test.ts`, `src/assets/images.ts`, `src/assets/portrait.jpg`, `src/styles/tokens.css`, `src/styles/base.css`, `src/layouts/Base.astro`, `src/components/Nav.astro`, `src/components/Footer.astro`, `src/components/Hero.astro`, `src/client/clock.ts`
- Modify: `src/lib/time.ts`, `src/lib/time.test.ts`, `src/pages/index.astro`

**Interfaces:**
- Consumes: `site`, `formatClock(date: Date, timeZone: string): string`.
- Produces:
  - `telHref(digits: string): string`
  - `whatsappUrl(digits: string, text?: string): string`
  - `callLine(now: Date, place: Pick<Site, 'city' | 'timeZone' | 'callHours'>): string`
  - `formatDate(date: Date): string`, for example `'7 December 2026'` (en-GB, UTC)
  - `image(key: string): ImageMetadata` in `src/assets/images.ts`; throws `Unknown image: <key>`
  - `Base.astro` props `{ title: string; description: string; lang?: Lang }` (Task 8 adds `alternates`, Task 11 adds `ogImage`, `ogType` and `schema`). Base wraps the page in `<main id="main">`; pages pass only their sections.

- [ ] **Step 1: Write the failing tests.** `src/lib/contact.test.ts`:
  ```ts
  const digits = '994517986771'
  const baku = { city: 'Baku', timeZone: 'Asia/Baku', callHours: { from: 10, to: 20 } }
  const open = (clock: string): string => `It's ${clock} in Baku. I pick up calls until 20:00.`
  const closed = (clock: string): string => `It's ${clock} in Baku. I pick up calls from 10:00. WhatsApp works any time.`
  test('tel link', () => equal(telHref(digits), 'tel:+994517986771'))
  test('plain WhatsApp link without text', () => {
    equal(whatsappUrl(digits), 'https://wa.me/994517986771'); equal(whatsappUrl(digits, '   '), 'https://wa.me/994517986771')
  })
  test('WhatsApp text is trimmed and encoded', () => {
    equal(whatsappUrl(digits, ' Salam & #1 ə? '), 'https://wa.me/994517986771?text=Salam%20%26%20%231%20%C9%99%3F')
    equal(whatsappUrl(digits, 'Привет 👋'), 'https://wa.me/994517986771?text=%D0%9F%D1%80%D0%B8%D0%B2%D0%B5%D1%82%20%F0%9F%91%8B')
  })
  test('calls open at exactly 10:00', () => equal(callLine(new Date('2026-12-15T06:00:00Z'), baku), open('10:00')))
  test('calls still open at 19:59', () => equal(callLine(new Date('2026-12-15T15:59:00Z'), baku), open('19:59')))
  test('calls closed at exactly 20:00', () => equal(callLine(new Date('2026-12-15T16:00:00Z'), baku), closed('20:00')))
  test('calls closed at midnight', () => equal(callLine(new Date('2026-12-15T20:00:00Z'), baku), closed('00:00')))
  test('calls closed at 09:59', () => equal(callLine(new Date('2026-12-15T05:59:00Z'), baku), closed('09:59')))
  ```
  Add to `src/lib/time.test.ts`: `test('formats a date in British English', () => equal(formatDate(new Date('2026-12-07')), '7 December 2026'))`.
- [ ] **Step 2: Run `pnpm test`.** Expected: FAIL, `contact.ts` is missing and `formatDate` is not exported.
- [ ] **Step 3: Implement.** `callLine` reads the hour from `formatClock`; calls are open when `from <= hour < to`; hours print with two digits.
- [ ] **Step 4: Run `pnpm test`.** Expected: PASS.
- [ ] **Step 5: Grade the portrait, once, outside the repo.** Write a one-off Swift script (AppKit) in the session scratchpad. Input: the portrait path from Global Constraints. Per pixel, with sRGB values from 0 to 1:
  ```
  L = 0.2126 r + 0.7152 g + 0.0722 b
  w = 1 - smoothstep(0.16, 0.32, L)          1 in the dark backdrop, 0 on skin and highlights
  dark = (10, 13, 20) / 255 * (L / 0.0745)   0.0745 is the luminance of the measured corner, #131313
  out = pixel * (1 - w) + dark * w
  ```
  Save as JPEG quality 0.92 to `src/assets/portrait.jpg`. Expected: 1024×1024; each corner pixel (8px in) within ±3 of `#0a0d14` per channel; a cheek pixel within ±2 of the source; `grep -c -a -i -E "exif|xmp|c2pa|google" src/assets/portrait.jpg` prints `0` (remove APP1 and APP11 segments if not). Look at the source and the result side by side: the skin must not turn blue. If the top edge of the square still reads as a box, widen the smoothstep to at most (0.16, 0.36), run again and ledger the values.
- [ ] **Step 6: Build the page frame.**
  - `tokens.css`: the palette as `--bg`, `--surface`, `--ink`, `--muted`, `--accent`, `--accent-ink`; the type scale; spacing; one outer margin between 16 and 32px.
  - `base.css`: reset; body in `"Geist Variable"` on `--bg`; links; focus ring `outline: 2px solid var(--accent); outline-offset: 3px`; `.visually-hidden`; the button (square corners, flat fill; accent fill only on Call).
  - `images.ts`: `import.meta.glob<{ default: ImageMetadata }>('./**/*.{jpg,png,webp}', { eager: true })` and `image(key)` over it.
  - `Base.astro`: imports `@fontsource-variable/geist` and both CSS files; preloads `@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url` (`rel="preload" as="font" type="font/woff2" crossorigin`); `<meta name="theme-color" content="#0a0d14">`; the favicon; a skip link to `#main`; Nav; `<main id="main"><slot /></main>`; Footer. When `lang` is not `en`, Nav and Footer carry `lang="en"`.
  - `Nav.astro`: wordmark `elshanx` to `/`; links Work `/#work`, Services `/#services`, Experience `/#experience`, Writing `/blog/`; a Call link (`telHref`, `aria-label="Call +994 51 798 67 71"`, accent fill). At 390px the four links wrap to a second row; no menu button.
  - `Hero.astro`: the square portrait as `<Picture src={image('portrait.jpg')} formats={['avif', 'webp']} widths={[400, 800, 1024]} loading="eager" fetchpriority="high" alt="Elshan Alkhabaz">` with `sizes` matching its rendered width; `<h1>Elshan Alkhabaz</h1>` at weight 300, about 11vw on desktop, two lines at most at every width; `site.intro` as one `<p>` statement; the actions Call +994 51 798 67 71 (accent, `telHref`, `data-hero-call`) and WhatsApp (`whatsappUrl(digits)`, not accent); `<p data-call-line>Baku, GMT+4</p>` with `min-height: 2lh` so the longer sentence does not move anything; the side lines `Baku, Azerbaijan` with `<span data-clock>GMT+4</span>`, and `Software engineer at PASHA Bank` with `Open to freelance projects`. On a phone the first screen holds the name, the sentence and the Call button.
  - `clock.ts`: on load and every 30 seconds, writes `callLine(new Date(), site)` into `[data-call-line]` and `` `${formatClock(now, site.timeZone)}, ${site.utcOffsetLabel}` `` into `[data-clock]`.
  - `Footer.astro`: `Front-end engineer in Baku`; links GitHub, LinkedIn, Telegram and RSS (`/rss.xml`); the build year.
  - `index.astro`: `<Base title="Elshan Alkhabaz, front-end engineer in Baku" description="Front-end engineer in Baku. Fast websites and web apps for businesses, and payment software for banks. Call or WhatsApp +994 51 798 67 71.">` around `<Hero />`.
- [ ] **Step 7: Verify in the browser** on the built site at 1440×900:
  - `snapshot -i`: links Work, Services, Experience and Writing; a link named "Call +994 51 798 67 71" to `tel:+994517986771`; a WhatsApp link to `https://wa.me/994517986771`.
  - `eval "document.querySelector('[data-call-line]').textContent"` starts with `It's ` and contains `in Baku`.
  - Layout shift: `vitals` reports CLS below 0.01.
  - `set device "iPhone 14"`, reload: `eval "document.querySelector('[data-hero-call]').getBoundingClientRect().bottom <= innerHeight"` → `true`; `eval "document.documentElement.scrollWidth <= innerWidth"` → `true`.
  - Screenshots at 1440 and on the phone; look at both.
  - `pnpm check && pnpm lint` → 0 errors, 0 problems.
- [ ] **Step 8: Commit.** `git add src && git commit -m "add layout and hero" && git push`.

### Task 4: Client-site captures

**Files:**
- Create: `scripts/ab.ts`, `scripts/capture.ts`, `src/assets/shots/{dayaq,manual-terapiya,time-academy,dayaq-phone}.jpg`
- Modify: `src/data/clients.ts` (final `href` and `capture` values), `package.json` (script `capture`: `node scripts/capture.ts`)

**Interfaces:**
- Consumes: `clients`.
- Produces: in `scripts/ab.ts`, `openBrowser(prefix: string): Browser` with `interface Browser { run(...args: string[]): string; close(): void }`. It gets a name from `agent-browser session id --scope worktree --prefix <prefix>` and runs `agent-browser --session <name> …` through `execFileSync`. Picture keys `shots/<slug>.jpg` and `shots/dayaq-phone.jpg`.

- [ ] **Step 1: Check each link.** For every `clients` and `alsoBuilt` href: `curl -s -o /dev/null -L -w "%{http_code} %{url_effective}\n" <href>`. Expected: `200`. If the final URL differs (www, a path), use the final URL as `href`, keep `display` as the bare domain, and update the matching test if it pins that URL.
- [ ] **Step 2: Write `scripts/capture.ts`.** For each client: `set viewport 1440 900 2`, `open <href>`, `wait --load load`, `wait --fn "[...document.images].every((i) => i.complete)"`, then `eval` that removes every `capture.hide` selector from the DOM and scrolls to `capture.offset`, then `wait 1500` for entrance animations, then `screenshot --screenshot-format jpeg --screenshot-quality 90 src/assets/shots/<slug>.jpg`. Then DAYAQ once more at `set viewport 390 844 3` into `shots/dayaq-phone.jpg`. Close the session at the end.
- [ ] **Step 3: Run `pnpm capture`, then `sips -g pixelWidth -g pixelHeight src/assets/shots/*.jpg`.** Expected: 2880×1800 for the three desktop shots, 1170×2532 for the phone shot.
- [ ] **Step 4: Look at every picture.** Each must show: no cookie or consent banner, no chat bubble over content, no half-faded entrance animation, no empty image box; and on Time Academy no student name, photo or score anywhere in the frame. For each failure, find the element with `snapshot -i` and add its selector to that client's `capture.hide`, or change `capture.offset`; run again. Never click "accept" on a banner: remove it from the DOM.
- [ ] **Step 5: Verify and commit.** `pnpm test && pnpm check && pnpm lint` pass. `git add scripts src package.json && git commit -m "add client site captures" && git push`.

### Task 5: Home sections and the contact form

**Files:**
- Create: `src/components/home/{Experience,Services,Recommendations,OwnWork,Contact}.astro`, `src/client/contact-form.ts`, `src/client/clip.ts`
- Move: `public/work/frontpage.webp`, `public/work/qaqash-poster.webp` → `src/assets/work/`
- Modify: `src/pages/index.astro` (after Hero: Experience, Services, Recommendations, OwnWork, Contact; Task 6 puts Work after Hero and Task 8 puts Writing before Contact)

**Interfaces:**
- Consumes: `jobs`, `services`, `testimonials`, `projects`, `moreWork`, `site`, `image()`, `formatDate()`, `telHref()`, `whatsappUrl()`.
- Produces: section ids `experience`, `services`, `recommendations`, `own-work`, `contact`; `clip.ts` plays every `video[data-clip]` while at least half of it is on screen, and never without `prefers-reduced-motion: no-preference` (then the poster shows with `controls`). Task 9 reuses it.

- [ ] **Step 1: Move the two pictures** with `git mv`.
- [ ] **Step 2: Build the sections with this copy.**
  - Experience: h2 `Six years of front-end, five in banking`; per job the company, `years` and `summary`; a link `Full résumé` to `/cv/`.
  - Services: the picture `shots/dayaq-phone.jpg` (alt `dayag.az on a phone`), h2 `What I build`, all four services with name, note and detail visible.
  - Recommendations: the `fonts.html` layout. h2 `What colleagues say`. Orkhan first: a disc with initials computed from the name, `Orkhan Huseynli · Software Engineer, Backend and Infrastructure`, the pull sentence as a `<p>` statement, the three paragraphs in a `<blockquote cite={site.recommendationsUrl}>`, the state line `Senior to Elshan, did not manage him directly · LinkedIn, 12 December 2026` (date through `formatDate`). Galib as an indented reply with the same parts and no pull sentence. Then `Read both on LinkedIn` to `site.recommendationsUrl`. No photos.
  - OwnWork: h2 `Things I build for myself`. qaqash: `<video data-clip muted loop playsinline preload="none">` with `/work/qaqash.mp4` and its poster from `getImage({ src: image('work/qaqash-poster.webp'), format: 'webp' })`, caption `qaqash` and `A companion that lives in the Mac notch.`, linked to `/work/qaqash/`. frontpage: its picture, `frontpage` and `A calm RSS reader.`, linked to `/work/frontpage/`. Then `Also devports, devclean and more on GitHub.` with the three links (`moreWork` and the GitHub profile).
  - Contact: h2 `Have a project in mind?`; the form below; `Nothing is stored on this site. Your message goes straight to my WhatsApp.`; rows Phone (`telHref`), Email (`mailto:`) and City `Baku, Azerbaijan`.
    ```html
    <form action="https://wa.me/994517986771" method="get" target="_blank" data-whatsapp-form>
      <label for="wa-text">Write it here. It opens in WhatsApp.</label>
      <input id="wa-text" type="text" maxlength="1000" autocomplete="off" placeholder="I need a site for my clinic…" />
      <button type="submit" aria-label="Open in WhatsApp">→</button>
    </form>
    ```
    Build `action` from `whatsappUrl(site.phone.digits)`. The input has no `name`.
  - `contact-form.ts`: on submit, `preventDefault()` and `window.open(whatsappUrl(site.phone.digits, input.value), '_blank', 'noopener')`.
- [ ] **Step 3: Verify the page** on the built site at 1440×900: `snapshot` shows the headings in this order: `Six years of front-end, five in banking`, `What I build`, `What colleagues say`, `Things I build for myself`, `Have a project in mind?`. `eval "document.querySelectorAll('blockquote').length"` → `2`.
- [ ] **Step 4: Verify the form.**
  - `eval "document.querySelector('[data-whatsapp-form]').querySelectorAll('[name]').length"` → `0` (without JavaScript the browser opens the plain chat).
  - `eval "window.open = (url) => { window.openedUrl = url; return null }"`, then `fill` the field with `Salam & #1 ə? Привет`, `press Enter`, then `eval "window.openedUrl"` → `https://wa.me/994517986771?text=Salam%20%26%20%231%20%C9%99%3F%20%D0%9F%D1%80%D0%B8%D0%B2%D0%B5%D1%82`.
  - With an empty field the same check gives `https://wa.me/994517986771`.
- [ ] **Step 5: Look and commit.** Screenshots at 1440 and on the phone; look at every section. `pnpm check && pnpm lint && pnpm test` pass. `git add src public && git commit -m "add home sections" && git push`.

### Task 6: Laptop model, stills and the client work section

**Files:** Create `src/client/laptop/model.ts`, `src/pages/still/[slug].astro`, `scripts/stills.ts`, `src/assets/stills/{dayaq,manual-terapiya,time-academy}.jpg`, `src/components/home/Work.astro`, `src/client/work.ts`. Modify `src/pages/index.astro` (Work after Hero), `package.json` (`stills`: `node scripts/stills.ts`).

**Interfaces:**
- Produces in `model.ts`: `STAGE_ASPECT = 4 / 3`, `BASE_YAW = 0.25`, `interface LaptopScene { item: Group; setScreen(texture: Texture): void; setSize(width: number, height: number, pixelRatio: number): void; render(): void; dispose(): void }`, `createLaptopScene(canvas: HTMLCanvasElement): LaptopScene`, `loadScreenTexture(url: string): Promise<Texture>`.
- Produces in `work.ts`: `select(index: number): void` (sets `aria-pressed` on the project buttons, `data-active` on `[data-stage]`, and the stage `aria-label` `Laptop showing <display>`). Stage markup: `<div class="stage" data-stage role="img" aria-label="Laptop showing dayag.az">` holding the three stills.

- [ ] **Step 1: Port the laptop** from the mockup (lines 289–372: `slab`, `studioLight`, renderer settings, floor, plinth, key light, hemisphere light, laptop parts; camera FOV 30 at (−0.9, 1.6, 3.9) looking at (0, 1.28, 0)) into `model.ts`, typed. Keep `PCFShadowMap`. Textures use `SRGBColorSpace` and anisotropy 4. The spec's model needs parts the mockup lacks: add raised keys on the deck (one `InstancedMesh` of small `slab`s in the deck colour), a hinge (a cylinder along the lid's lower edge) and a camera notch (a small dark rounded shape at the top centre of the glass). No logo.
- [ ] **Step 2: Dev-only still route.** `getStaticPaths` returns `[]` when `import.meta.env.PROD`, else one path per client. The page is a 960×720 canvas on `#0a0d14` with `data-shot` = `(await getImage({ src: image('shots/<slug>.jpg'), width: 1440, format: 'webp' })).src`. Its script creates the scene, calls `setSize(960, 720, devicePixelRatio)`, sets `item.rotation.y = BASE_YAW`, awaits the texture, renders once and sets `window.stillReady = true`.
- [ ] **Step 3: `scripts/stills.ts`.** Exits with `Run pnpm dev first` when http://localhost:4321/ does not answer. Per client: `set viewport 960 720 2`, `open http://localhost:4321/still/<slug>/`, `wait --fn "window.stillReady === true"`, `screenshot --screenshot-format jpeg --screenshot-quality 92 src/assets/stills/<slug>.jpg`.
- [ ] **Step 4: Render and check.** With `pnpm dev` in the background, run `pnpm stills`. Expected: three 1920×1440 files. Look at each: the whole laptop and the top of the plinth in frame, the site sharp on the screen. Corner pixels within ±2 of `#0a0d14` (Task 3's sampler); if tone mapping shifts the background, keep the background out of tone mapping and render again. If the laptop still looks crude after one round of fixes, model it in Blender 5.2, export a GLB, load it with `GLTFLoader`, and ledger that the build now has a model file (the final report tells Elshan).
- [ ] **Step 5: Work section** `#work`: h2 `Client work`; the stage (`aspect-ratio: 4 / 3`, background `#0a0d14`, no mask) with the three stills stacked as `<Picture formats={['avif', 'webp']} widths={[640, 960, 1920]} loading="lazy" alt="">`; project buttons (`type="button"`, `aria-pressed`) with the summary and a link to the site; DAYAQ also gets `Case study` to `/work/dayaq/`; then the line `Also Diksiya Akademiyası, speech courses, diksiya.az. And FIRST LEGO League Azerbaijan, live in 2023, then moved to firstlegoleague.org.` with links. Stills crossfade in 200 ms (no fade with reduced motion).
- [ ] **Step 6: Verify.** `pnpm build && ls dist/still` → no such directory. On the preview with `set device "iPhone 14"`: click `Manual Terapiya` → its `aria-pressed` is `true`, the stage label is `Laptop showing manualterapiya.az`, the second still has opacity 1. Screenshots at 1440 and phone; look. Commit `add laptop stills and client work`.

### Task 7: Live 3D layer

**Files:** Create `src/client/laptop/live.ts`. Modify `src/client/work.ts`, `src/components/home/Work.astro` (canvas, `data-shots`).

**Interfaces:** Produces `startLive(stage: HTMLElement, shots: string[], initial: number): Promise<LiveLaptop>` with `interface LiveLaptop { select(index: number): void; stop(): void }`.

- [ ] **Step 1: Implement.**
  - Gate in `work.ts`: `(hover: hover) and (pointer: fine) and (min-width: 1024px)` matches and `(prefers-reduced-motion: reduce)` does not; then an IntersectionObserver on `#work` (`rootMargin: '400px 0px'`); on first hit, `getContext('webgl2')` on a scratch canvas, then `import('./laptop/live.ts')`. Every failure is caught; the stills stay.
  - `startLive`: canvas at the stage size, pixel ratio `Math.min(devicePixelRatio, 2)`, all shot textures, the first frame at `BASE_YAW` with the active project, then a 300 ms fade-in. The stills stay underneath.
  - `select(i)` swaps the texture and sets the target yaw to `(i - 1) * 0.3`. Drag turns it, target clamped to ±1.3 rad. The stage gets `tabindex="0"`; ArrowLeft and ArrowRight move the target by 0.15 rad. Ease `yaw += (target - yaw) * 0.08`.
  - Idle turn: one sweep `0.45 * sin(2πt / 5 s)` for 5 s when the section first shows, only if the visitor has not used the laptop. Any pointer or key input ends it for good.
  - Draw only while something moves; stop off screen; on `visibilitychange` to hidden call `stop()` (dispose everything, canvas opacity 0) and start again when visible; on `webglcontextlost` hide the canvas and stop. The canvas is `aria-hidden="true"` and carries no text.
- [ ] **Step 2: Verify at 1440×900.** Before scrolling, `network requests --filter three` and `--filter live` show nothing. After `scrollintoview` on the Work heading, the canvas reaches opacity 1 and the chunk appears. `vitals`: the LCP element is not a canvas and CLS stays below 0.01. Keyboard: focus `Time Academy`, press Enter → `aria-pressed` true; focus the stage, screenshot, press ArrowRight five times, `diff screenshot --baseline` reports a change. `set media dark reduced-motion` → no live chunk. `set device "iPhone 14"`, scroll the whole page → no `three` or `live` request.
- [ ] **Step 3: Failure paths.** (a) `network route` with an abort on the live chunk's file name (from the requests above), reload, scroll to Work → the still has opacity 1 and `errors` is empty; `network unroute`. (b) With the canvas live, `eval` `loseContext()` through `WEBGL_lose_context` on its WebGL2 context → canvas opacity 0, still visible, `errors` empty. Commit `add live laptop`.

### Task 8: Blog

**Files:** Create `src/content.config.ts`, `src/lib/posts.ts`, `src/lib/posts.test.ts`, `src/styles/prose.css`, `src/components/PostList.astro`, `src/components/PostPage.astro`, `src/components/home/Writing.astro`, `src/pages/blog/index.astro`, `src/pages/blog/[slug]/index.astro`, `src/pages/blog/[slug]/[lang].astro`, `src/pages/rss.xml.ts`. Modify `src/layouts/Base.astro` (prop `alternates?: { hreflang: string; href: string }[]`, RSS `<link rel="alternate">`), `src/pages/index.astro`, `README.md` (how to add a post and a translation).

**Interfaces:** Produces in `posts.ts`: `LANG_NAMES: Record<Lang, string>` (`English`, `Azərbaycanca`, `Русский`); `interface PostEntry { id: string; body?: string; data: PostData }`; `interface PostVersion { slug: string; lang: Lang; isOriginal: boolean; path: string }`; `postVersion(entry: PostEntry): PostVersion`; `visiblePosts<T extends PostEntry>(entries: T[], showDrafts: boolean): T[]`; `originalsNewestFirst<T extends PostEntry>(entries: T[]): T[]`; `versionsOf<T extends PostEntry>(entries: T[], slug: string): T[]`; `readingMinutes(body: string): number`. Call sites pass `import.meta.env.DEV` as `showDrafts`.

Collection: `glob({ pattern: '**/*.md', base: './src/content/blog', generateId: ({ entry }) => entry.replace(/\.md$/, '') })`; schema title, description, `date: z.coerce.date()`, optional coerced `updated`, topic, `lang` enum en/az/ru default en, `draft` default false.

- [ ] **Step 1: Failing tests** (`entry(id, data?)` builds a PostEntry): `one-site/index` → `{ slug: 'one-site', lang: 'en', isOriginal: true, path: '/blog/one-site/' }`; `one-site/index` with `lang: 'az'` → lang `az`, same path; `one-site/ru` with `lang: 'en'` → `{ slug: 'one-site', lang: 'ru', isOriginal: false, path: '/blog/one-site/ru/' }`; `one-site/de` and `loose` throw `/Bad post file/`; `visiblePosts` drops a draft original with its finished `az` file, drops a translation without an original, keeps drafts when `showDrafts` is true; `originalsNewestFirst` returns originals only, newest first; `versionsOf` returns `index`, `az`, `ru` in that order whatever the input order; `readingMinutes('')` → 1, 200 words → 1, 201 words → 2, 201 Cyrillic words → 2.
- [ ] **Step 2: Run `pnpm test`** → FAIL. **Step 3: Implement.** A file name is `index`, `az` or `ru` (the spec's three routes); anything else throws `Bad post file: <id>`. **Step 4: Run** → PASS.
- [ ] **Step 5: Pages.** `/blog/`: title `Writing by Elshan Alkhabaz`, h1 `Writing`, PostList of originals (title link, topic, `N min read`, `formatDate`; translations as `Also in` links with `lang` and `hreflang`), `No posts yet.` when empty, `(draft)` after drafts in dev. Post routes render PostPage: Base `lang` = the version's language; `alternates` (only with more than one version) = each version plus `x-default` → the original; h1; a meta line in `<p lang="en">` (date · topic · N min read); a `Read in` switcher; `<Content />`; `All posts`. Home `#writing`: h2 `Writing`, the latest three originals, `All posts`; nothing when empty. RSS: title `Writing by Elshan Alkhabaz`, description `Posts by Elshan Alkhabaz, front-end engineer in Baku.`, originals only.
- [ ] **Step 6: Verify with a temporary fixture** (never committed). Add `src/content/blog/glyph-check/{index,az,ru}.md`, `draft: false`, each with `Ə ə Ğ ğ İ ı Ş ş Ç ç Ö ö Ü ü` and the full Russian alphabet in both cases. `pnpm build`: `dist/blog/glyph-check/az/index.html` has `lang="az"` and `hreflang` links for `en`, `ru`, `x-default`; `dist/rss.xml` has `/blog/glyph-check/` and no `/az/`; `xmllint --noout dist/rss.xml` is silent. On the preview, at `/blog/glyph-check/az/`, `eval` the glyph test: wait for `document.fonts.load('64px "Geist Variable"', letters)`, then list each letter whose canvas width in `"Geist Variable", monospace` equals its width in `monospace` → `[]`. Delete the fixture and build: `grep -c 'id="writing"' dist/index.html` → 0; `/blog/` says `No posts yet.`; `grep -c "<item>" dist/rss.xml` → 0 and the feed still passes `xmllint`. Commit `add blog`.

### Task 9: Case studies

**Files:** Create `src/pages/work/[slug].astro`.

- [ ] **Step 1: Build the page.** Title `<title> case study · Elshan Alkhabaz`, description = summary; h1 = title; summary as a statement; period, role, stack and (qaqash) `In progress` as plain text, no badge; header media through `image(project.media.image)` with `loading="eager"`, and for qaqash the clip with `data-clip`, `controls` and its poster (`clip.ts`); sections as h2 and paragraphs; links open in a new tab with `rel="noopener noreferrer"`; `Next: <title>` through `nextProject`.
- [ ] **Step 2: Verify.** Three folders in `dist/work/`, one `<h1` each; `dist/work/dayaq/index.html` links `https://www.dayag.az/`; `grep -o 'href="/work/[a-z]*/"' dist/index.html | sort -u` prints three lines (no orphan page). On the preview, `/work/qaqash/` plays the clip, and with reduced motion `video.paused` is `true`. Screenshots; look. Commit `add case studies`.

### Task 10: CV page and PDF

**Files:** Create `src/pages/cv.astro`, `scripts/cv-pdf.ts`. Modify `public/cv.pdf`, `package.json` (`cv`: `node scripts/cv-pdf.ts`).

- [ ] **Step 1: The page.** Title `CV · Elshan Alkhabaz`; h1 the name; `cvHeadline`; contact line Baku, Azerbaijan · phone · email · linkedin.com/in/elshanx · github.com/elshanx · t.me/elshanx; `cvSummary`; each job with role, dates, place and highlights; skills; `Download PDF` to `/cv.pdf`. Print CSS: `@page { size: A4; margin: 14mm }`, white page, black text, nav, footer and the download link hidden, no break inside a job.
- [ ] **Step 2: The PDF.** `cv-pdf.ts` needs `pnpm preview`: open `/cv/`, `wait --fn "document.fonts.status === 'loaded'"`, `pdf public/cv.pdf`.
- [ ] **Step 3: Verify** with a Swift PDFKit check: page count at most 2, page 1 media box 595×842 (A4), text has `Elshan Alkhabaz` and `Baku`, and neither `Tbilisi` nor `Akbarov`. If the box is 612×792 (Letter), print with Chrome instead (`--headless=new --no-pdf-header-footer --print-to-pdf=public/cv.pdf http://localhost:4321/cv/`) and ledger which tool gave A4. Look at the pages. Commit `add cv page and pdf`.

### Task 11: SEO, link previews, sitemap, robots, 404

**Files:** Create `src/lib/schema.ts`, `src/lib/schema.test.ts`, `src/pages/still/card/[name].astro`, `src/assets/og/{home,blog}.png`, `src/pages/robots.txt.ts`, `src/pages/404.astro`. Modify `src/layouts/Base.astro`, `astro.config.ts`, `scripts/stills.ts`, `src/pages/index.astro`, the blog pages, `src/pages/work/[slug].astro`.

**Interfaces:** `jsonLd(data: Record<string, unknown>): string`; `homeSchema(site: Site, origin: string): Record<string, unknown>` (an `@graph` of Person and ProfessionalService); `postSchema(post: PostData, url: string, site: Site, origin: string, image: string): Record<string, unknown>`. Base gains `ogImage?: ImageMetadata` (default the home card), `ogType?: 'website' | 'article'`, `schema?: Record<string, unknown>`.

- [ ] **Step 1: Failing tests.** `jsonLd({ headline: '</script><script>alert(1)</script>' })` has no `</script>` and has `</script>`. `homeSchema(site, 'https://example.com')`: Person telephone `+994517986771`, email `elshan.alkhabaz@icloud.com`, jobTitle `Front-end engineer`, addressLocality `Baku`, addressCountry `AZ`, sameAs with the GitHub and LinkedIn URLs; ProfessionalService with the same telephone and areaServed `['Azerbaijan', 'Worldwide']`. `postSchema` with `lang: 'az'` and date `2026-12-15`: `@type` `BlogPosting`, inLanguage `az`, datePublished `2026-12-15T00:00:00.000Z`, dateModified equal to it when `updated` is missing, author name `Elshan Alkhabaz`. Run → FAIL; implement; run → PASS.
- [ ] **Step 2: Head and pages.** Canonical `new URL(Astro.url.pathname, Astro.site)`; `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name` `Elshan Alkhabaz`, `og:image` (absolute, from `getImage({ src: ogImage, width: 1200, height: 630, fit: 'cover', format: 'jpeg' })`) with width and height; `twitter:card` `summary_large_image`; JSON-LD through `set:html={jsonLd(schema)}`. Cards: dev-only `/still/card/home/` and `/still/card/blog/` at 1200×630 (portrait, name, one line), rendered by `pnpm stills` as PNG. Images per page as in the rulings. Sitemap: `sitemap({ filter: (page) => !page.endsWith('/404/') })`. robots: `User-agent: *`, `Allow: /`, `Sitemap: <site>sitemap-index.xml`. 404: h1 `This page does not exist`, one sentence, links Home, Writing and Call.
- [ ] **Step 3: Verify.** Both cards 1200×630; look. The sitemap lists `/`, `/blog/`, `/cv/` and the three case studies, without 404 or still pages; every `application/ld+json` block in `dist/index.html` parses with `JSON.parse`; the `og:image` file is 1200×630. Re-run the Task 8 fixture: posts carry BlogPosting with the right `inLanguage` and the blog card; the sitemap lists all three versions; delete the fixture. Commit `add seo and link previews`.

### Task 12: Motion and smooth scroll

**Files:** Create `src/client/reveal.ts`, `src/client/smooth.ts`, `src/styles/motion.css`. Modify `Base.astro` (scripts, `motion.css`, `lenis/dist/lenis.css`), `Hero.astro`, the section components (`data-reveal`).

- [ ] **Step 1: Implement.** Masked headline: each word of the name in an `overflow: hidden` span whose inner span rises from `translateY(100%)` over 700 ms, `cubic-bezier(0.2, 0.7, 0.2, 1)`, 80 ms apart; CSS only, inside `prefers-reduced-motion: no-preference`. `reveal.ts` (not run with reduced motion) adds `reveal-on` to `<html>`, sets `--i` on each `[data-reveal]` of a section and adds `is-in` once 15% of the section shows; hidden state `opacity: 0; transform: translateY(24px)` only under `html.reveal-on`; delay `calc(var(--i) * 70ms)`. Hover, `:active` `scale(0.97)` and `:focus-visible` states on every control. `smooth.ts`: `new Lenis({ autoRaf: true, anchors: true })` unless reduced motion.
- [ ] **Step 2: Verify.** `inspect.mjs http://localhost:4321/ --allow font-not-dealt --out .taste-skill/inspect/motion` has no `still-page` FAIL. With `set media dark reduced-motion`: the name's animation is `none`, `<html>` has no `lenis` class, every `[data-reveal]` has opacity 1. Without it, after scrolling to the bottom every `[data-reveal]` has opacity 1. Commit `add motion`.

### Task 13: Design gates

- [ ] **Step 1:** `node /Users/elshanx/.claude/skills/design-taste-frontend/scripts/lint.mjs src` → exit 0.
- [ ] **Step 2:** `node /Users/elshanx/.claude/skills/design-taste-frontend/scripts/inspect.mjs http://localhost:4321/ --allow font-not-dealt --out .taste-skill/inspect/home` → exit 0 at 1440, 768 and 390. Reason for the allowance: the spec picks Geist over the dealt Switzer.
- [ ] **Step 3:** The same with `--allow font-not-dealt,few-pictures` (text pages carry no subject pictures) on `/blog/`, `/cv/`, `/work/dayaq/`, `/work/frontpage/`, `/work/qaqash/` and `/no-such-page/` → exit 0 each.
- [ ] **Step 4:** Look at every screenshot the inspector lists. Write the critique in the shape of `/Users/elshanx/.claude/skills/design-taste-frontend/references/critique.md` §4 into `.taste-skill/critique.md`. Fix the top three problems, run steps 2–3 again, at most three rounds. Defend every remaining WARN in one sentence there. Commit `pass design gates`.

### Task 14: Three blog drafts

- [ ] **Step 1:** Use the `elshanizer` skill, then the `humanizer` skill, for `src/content/blog/one-site-in-three-languages/index.md` ("One site in three languages", topic `Next.js, i18n`), `calls-and-whatsapp-in-one-tap/index.md` ("Calls and WhatsApp in one tap", topic `Small business`) and `seo-checklist-for-small-businesses-in-baku/index.md` ("An SEO checklist for small businesses in Baku", topic `SEO`). Facts only from `src/data/projects/dayaq.ts` and this build; no invented clients, numbers or results. Frontmatter: description of 155 characters or fewer, `date: 2026-12-15`, `draft: true`.
- [ ] **Step 2:** `pnpm dev` lists the three as drafts; `pnpm build` leaves only `dist/blog/index.html` in `dist/blog`; `pnpm test` passes. Commit `add three blog drafts`.

### Task 15: Final acceptance

Record each command and result in the ledger.
1. `pnpm build && pnpm check && pnpm lint && pnpm test` pass.
2. Lighthouse, mobile, three runs each, median: `pnpm dlx lighthouse@13.8.0 <url> --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=<scratchpad>/lh.json --chrome-flags="--headless=new" --quiet` on `/`, `/blog/` and one post (set `draft: false` on one post in the working tree only, then restore it). Every score ≥ 95. If the masked headline delays LCP, start it from `translateY(40%)`.
3. Phone (`set device "iPhone 14"`): no `three` or `live` request on `/`, scrolled to the bottom.
4. Desktop: the still shows before the canvas, LCP is not a canvas, CLS below 0.01.
5. `inspect.mjs` 0 FAIL at 1440, 768 and 390 on `/` (Task 13 command, final build).
6. Keyboard reaches every control in reading order with a visible ring; `agent-browser a11y` on `/` → 0 violations.
7. Reduced motion: no Lenis, no animated name, no idle turn, no live layer.
8. `grep -oh 'tel:+[0-9]*' dist/index.html | sort -u` → `tel:+994517986771`; `grep -oh 'wa.me/[0-9]*' dist/index.html | sort -u` → `wa.me/994517986771`; the Task 5 form check.
9. Task 8 fixture checks again on the final build, then delete the fixture.
10. `xmllint --noout dist/sitemap-index.xml dist/sitemap-0.xml dist/rss.xml`; JSON-LD parses. Google's Rich Results Test needs the live domain: a launch item.
11. Every client name, summary and domain is in `dist/index.html` (the 3D content exists as text).
12. `grep -rIl -E "Name Surname|lorem|TODO|TBD" dist src` and `grep -rIl --exclude='*.test.ts' -E "Akbarov|Tbilisi|gmail|dayaq\.vercel\.app|fll\.az" dist src public README.md` → nothing (the content test holds that pattern on purpose).
13. `git ls-files src scripts '*.ts' '*.mjs' | grep -E '\.(astro|ts|mjs|css)$' | while read f; do n=$(grep -cv '^[[:space:]]*$' "$f"); [ "$n" -gt 150 ] && echo "$f $n"; done` → nothing.
14. Commit fixes as `pass acceptance` and push. The final report lists: copy drafted for Elshan's edit (service sentences 2–4, own-work captions, card text, the three posts), every ruling, and the launch items (domain, client OKs, first post, Vercel switch, Rich Results Test).
