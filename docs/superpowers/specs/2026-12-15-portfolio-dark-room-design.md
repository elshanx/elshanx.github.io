# Portfolio "dark room" — design

Status: approved by Elshan on 2026-12-15. One choice is open: the typeface (see Open items).

Supersedes `2026-11-19-portfolio-redesign-design.md` (the Zain-style Next.js build on the `redesign` branch). That spec stays as the record of the earlier build. Where the two disagree, this one wins.

Mockups (local, git-ignored): `.superpowers/brainstorm/43407-1797334042/content/dark-room-3.html` (the page) and `3d-demo.html` (the 3D options) and `fonts.html` (the font comparison, with the real recommendations). Art direction: `.taste-skill/direction.json` (design-taste-frontend draw, direction "dark-room", seed 283701988), changed by the redraws listed below.

## Intent

In Elshan's words: "I want clients to find me easily and trust me or at least start trusting just by looking at my portfolio/just by reading a blog." People must be able to call Elshan "with a single click".

Audiences, in order:

1. **Local business owners** in Azerbaijan, mostly on phones, reading English, Azerbaijani or Russian. They want to see real sites Elshan built, then call.
2. **Clients and recruiters abroad**, often on desktop. They want proof of work, experience and a way to get in touch.
3. **Engineers**, who judge the craft of the site itself.

## Goals

- The first screen shows who (real photo, name), what (front-end engineer: websites for businesses, payment software for banks) and one-tap contact: **Call +994 51 798 67 71** and WhatsApp.
- Trust from real things only: live client sites, LinkedIn recommendations, CV experience, dated blog posts.
- Found on Google: blog, RSS, sitemap, structured data, own domain. Blog posts can have Azerbaijani and Russian versions for local search.
- Fun: on desktop, the client sites play on a 3D laptop that visitors can turn.
- Fast and readable on phones first. Low upkeep: Elshan posts about once a month.

## Non-goals

- No CMS, database, server or form backend.
- No light theme and no theme toggle. The site is dark only.
- No translated site. The site is English only. Only blog posts can have Azerbaijani or Russian versions.
- No comments, newsletter or analytics beyond what the host gives.
- No 3D on phones.

## Anti-goals (failure even if it works)

- A copy of one reference site. The first "calm" mockup copied brittanychiang.com and Elshan rejected it.
- AI-invented pictures of Elshan, or AI-invented screens of client sites. Retouching a real photo is fine.
- Background photos that say nothing about the work. Elshan rejected the Baku night photos.
- Information that exists only inside the 3D view.
- Placeholder testimonials, post titles or invented numbers on the live site.
- A slow phone page because of the 3D.

## Approaches considered

- **Look.** A Bold (the existing Zain-style build), B Calm (Brittany Chiang, Alex Kondov), C Warm (Alex Zenkins, Leo Carter). Elshan picked B. The first B mockup copied one site, so the direction was redrawn as an original "dark room": lit objects in a dark studio, taken from all nine references.
- **3D.** A photos (a still device photo with the real screenshot), A real 3D, B abstract objects, C a 3D avatar. Elshan liked both A options and took the recommendation: layers. Every visitor gets the still picture. Desktop gets real 3D on top.
- **Stack.** (1) Keep building the Next.js 16 app on `redesign`. (2) Astro, static. (3) Eleventy. Elshan: "whatever the best stack is, we are going to use that". Chosen: Astro (reasons under Decisions). Eleventy is simpler, but bundling the 3D script and typed content is manual work there. Next.js sends React to every page for a site with almost no interaction, and its caching model caused the empty 404 shell in the earlier build.
- **Laptop model.** Built in code (chosen), modelled in Blender (fallback), or a downloaded model (rejected: licence and credit work).

## Decisions

### Decided by Elshan

- An original, calm look inspired by all the references, not a copy.
- Market: "both". The site is English only. Blog posts can be translated into Azerbaijani or Russian ("I want the website to be English only", "the blog itself could be translated").
- Call in one tap on +994 51 798 67 71.
- A blog, for search engines.
- Testimonials: real LinkedIn recommendations ("my linkedin has real recommendations by real people"). Two so far: Orkhan Huseynli (12 December 2026) and Galib Huseynzade (7 December 2026), about 80 words each in three paragraphs. Both are shown in full, with name, title, how each worked with Elshan, the date and a link to Elshan's LinkedIn recommendations. No photos of the recommenders. Source: `linkedin-recs.png` in the mockup folder. `fonts.html` shows one layout: a pull quote, then both texts in full.
- Domain: Elshan buys it.
- Client work shown: dayag.az, manualterapiya.az, diksiya.az, timeacademy.az and FIRST LEGO League Azerbaijan. FLL was live in 2023 and then moved to firstlegoleague.org, so it links there.
- No Baku background photos.
- 3D: option A, built as layers.
- Stack: the best fit, not tied to Next.js. Posts about once a month.
- Blender and other apps may be used.
- Portrait: Elshan's own photo. The repo copy carries no file metadata.
- Location: Baku.
- Telegram: @elshanx (`https://t.me/elshanx`). Elshan uses the handle elshanx everywhere.
- Bank work at CV level: PASHA Bank and AccessBank work is described as the CV describes it (onboarding app for business clients, micro frontends, a component library used by 20+ developers; an operations platform with 30+ modules). This replaces the old "only role and dates" rule.
- Case studies: DAYAQ, frontpage and qaqash keep their pages, on one shared template. The experience section replaces the filtered timeline.
- Kept from the old spec: Lenis smooth scroll (off with reduced motion), Vercel hosting, content in typed files, cutover by branch (master stays untouched until launch).

### Builder's calls (Elshan can override)

From "you can use my CV to get all the data you need":

- Name: **Elshan Alkhabaz** ("Akbarov" goes). Email: **elshan.alkhabaz@icloud.com**.
- Experience text comes from the CV.

Stack and structure:

- **Astro 7, static output**, TypeScript strict. Astro sends no JavaScript unless a page asks for it, so phones load almost none. It has typed Markdown collections for the blog, a per-page `<html lang>` (translated posts need it), official RSS and sitemap packages and built-in image optimisation. Nothing runs on a server.
- Client scripts are plain TypeScript in Astro `<script>` tags. No UI framework.
- New branch `dark-room` from `redesign`. It keeps the content files, helpers, tests and docs, and leaves the Zain build intact on `redesign`. The Next.js app is replaced on the new branch.
- Reused from `redesign`: `content/` data, `lib/` helpers (time, site URL), the node:test tests, and the DAYAQ, frontpage and qaqash case-study text with its media in `public/work/`.
- `/cv.pdf` is printed from `/cv/`, as on `redesign`, so the PDF and the page always agree.
- Fix: the DAYAQ link becomes https://www.dayag.az/ (dayaq.vercel.app returns 404).
- Add `.taste-skill/` to `.gitignore`.
- Contact defaults, each a constant Elshan can change: calls 10:00 to 20:00 local time, every day; WhatsApp on +994 51 798 67 71.

Look:

- **Palette** (dealt "Night and cornflower"): bg `#0a0d14`, surface `#131824`, ink `#e9edf3`, muted `#8891a1`, accent `#5a9bfc` (the Call button and focus rings only), accent ink `#0a0d14`.
- **Type:** one family, self-hosted from its `@fontsource-variable` package (SIL Open Font License). Light for the name, 400 and 500 elsewhere. The family must have every Azerbaijani and Russian letter, because posts can be translated. Five pass that check: Geist, Onest, Inter, IBM Plex Sans and Commissioner. Elshan picks one in `fonts.html`. The sheet dealt Switzer, but Switzer has no Ə ə and no Cyrillic, and its licence (ITF FFL 2.0, section 02) forbids its files in a public repository.
- The portrait is shown square, with its backdrop graded to `#0a0d14`. No fade masks on any picture.

### Redraws from the direction sheet

`direction.json` records no redraws, but the mockups changed these parts. This document wins over the sheet.

- **Hero:** dealt "control that reads the page". Now the dark-room portrait: Elshan lit in the dark, the name large, one sentence, Call and WhatsApp. Reason: there is no product control, and Elshan's face builds the most trust.
- **Work:** dealt "loose scatter". Now the 3D laptop with an active project list. Reason: Elshan picked option A.
- **Features (a stepping scene over a photo):** now experience as text only. Reason: no Baku photos. It is the page's one quiet screen.
- **Type size:** the sheet keeps headings at 28–40px with one line up to 5vw. The name is the one big line, at about 11vw. Reason: the references Elshan sent (Thomas Jackson, Leo Carter) lead with a big name. Section headings stay at 40px.
- **Type family:** Switzer → Elshan's pick (letters and licence, above).
- **Showcase ("headline you can type"):** dropped. The 3D laptop is the page's one interactive thing.

## Page structure

```
/            nav: wordmark, Work, Services, Experience, Writing, Call
             hero: portrait, name, one sentence, Call (accent), WhatsApp, call-hours line
             client work: 3D laptop (desktop) or still pictures (phone) + project list
             experience: "Six years of front-end, five in banking" + résumé link
             services: "What I build" (4 items)
             testimonials: LinkedIn recommendations as a comment thread
             own projects: qaqash and frontpage (case studies), devports and devclean (links)
             writing: latest posts (title, topic, reading time, date)
             contact: one field that opens WhatsApp; phone, email, city
             footer: one quiet line
/blog/            all posts, newest first
/blog/[slug]/     one post, in its original language
/blog/[slug]/az/  /blog/[slug]/ru/   a translated version of a post, when one exists
/rss.xml          RSS feed
/cv/  /cv.pdf     printable CV and the PDF
/work/[slug]/     case studies: dayaq, frontpage, qaqash (one template)
404, sitemap, robots.txt
```

The phone layout is its own composition in the same order. Each section opens with a heading that names it. The 2026-11-19 parts that go: giant name wordmark, marquee, status strip, filtered timeline, theme toggle, menu pill.

## Contact

- Call: `tel:+994517986771`. WhatsApp: `https://wa.me/994517986771`.
- The one-field form builds `https://wa.me/994517986771?text=<the typed message, encoded>` and opens it. Nothing is stored or sent anywhere else. Without JavaScript the form is a plain WhatsApp link.
- Email, Telegram, GitHub and LinkedIn links.
- Call-hours line, computed in the browser from Asia/Baku time: inside hours "It's 14:20 in Baku. I pick up calls until 20:00."; outside hours it points to WhatsApp. Without JavaScript it shows "Baku, GMT+4".

## 3D laptop (layers)

- **Still layer.** One picture per project: the laptop on the plinth showing that site. A script renders each one from the same three.js scene and camera in headless Chrome, as AVIF and WebP at 1x and 2x, committed under `public/`. Run it again when a screenshot changes. Used on phones, as the desktop placeholder, with reduced motion, when WebGL fails, in case-study headers and in link previews.
- **Live layer.** Loads only when `(hover: hover) and (pointer: fine)` matches, reduced motion is off and WebGL works. three.js is loaded by dynamic import when the work section comes near the viewport, not at page load. One canvas, same camera as the stills, so nothing jumps when it replaces the still (short crossfade).
- **Controls.** The project names are HTML buttons. A click changes the screen and turns the laptop. Drag turns it (about ±75°). Arrow keys turn it when it has focus (a wrapper with `role="img"`, an `aria-label` that names the shown site, `tabindex="0"`). No text on the canvas. The idle turn runs only without reduced motion.
- **Cost control.** Draw only while something moves. Stop when off screen. Pixel ratio at most 2. Free GPU resources when the page is hidden.
- **Model.** Built in code: rounded body, keys, hinge, camera notch, trackpad, no logo. If it still looks crude after one round, model it in Blender 5.2 (installed) and export a GLB. Then measure the GLB and tell Elshan that "no model files" no longer holds.
- **Screenshots.** Capture each site again at 1440×900, 2x, top of page. The Time Academy frame leaves out the students' names, photos and scores. The current 800×500 captures are mockup-only. Captures of these public pages go into the repo, as `public/work/dayaq.webp` already does on `redesign`. Each client's OK stays a launch gate.
- **Growth, not at launch:** the screen scrolls the full site, a phone joins the laptop, the lid opens on scroll, a screen recording plays, the scene opens each case study. Rule: every 3D feature also gives its information as normal text.

## Blog

- Markdown files in `src/content/blog/`. Frontmatter: title, description, date, optional updated date, topic, language (`en`, `az` or `ru`, default `en`), draft flag. Reading time is computed. Drafts do not build in production.
- A post can have Azerbaijani and Russian versions. The original is at `/blog/[slug]/`, a translation at `/blog/[slug]/az/` or `/blog/[slug]/ru/`. Each version sets its own `lang`, links to the other versions by language name, and carries hreflang alternates. Only the post is translated; the site around it stays English. Launch needs no translation.
- Each post has a canonical URL, a link-preview image, BlogPosting structured data and an RSS entry.
- Launch with at least one post Elshan has approved. The builder drafts three for Elshan to edit, with the elshanizer and humanizer skills: "One site in three languages" (DAYAQ), "Calls and WhatsApp in one tap" and "An SEO checklist for small businesses in Baku".
- Cover pictures are optional. Gemini prompts come later, in the same dark studio style.

## Search (SEO)

- `site` in the Astro config is the domain Elshan buys. Canonical URLs everywhere.
- hreflang only between the versions of a translated post. The original is x-default.
- Structured data: Person and ProfessionalService on `/` (name, job title, telephone, email, Baku, area served, GitHub and LinkedIn), BlogPosting with `inLanguage` on posts.
- A title and description for every page and post version. Link-preview images per page type.

## Constraints

- Elshan's code rules: explicit TypeScript types, no `any`, ES modules, no code comments, every source file under 150 lines, shared code extracted once, short lowercase commit messages.
- Dependencies, each with its reason: `astro` (framework), `@astrojs/sitemap` and `@astrojs/rss` (search), `three` and `@types/three` (3D), the picked `@fontsource-variable` package (type), `lenis` (kept). `sharp` only if Astro's image service needs it. Anything else needs a written reason.
- design-taste-frontend house rules apply. Gate: `lint.mjs` and `inspect.mjs` at 1440, 768 and 390 on the built site.
- No third-party requests at runtime. Only links the visitor clicks leave the site.
- Site copy in plain English. Translated posts are Elshan's; the builder drafts one only when Elshan asks.

## Acceptance

- Build, `astro check`, lint and the node:test tests pass.
- Lighthouse (mobile) at least 95 for Performance, Accessibility, Best Practices and SEO on `/`, `/blog/` and one post.
- At 390px, the page makes no request for three.js or any 3D file.
- On desktop, the still shows first, the canvas is never the LCP element, and nothing jumps when the 3D appears.
- `inspect.mjs`: 0 FAIL at 1440, 768 and 390.
- Keyboard: every control works; the project list changes the laptop; arrow keys turn it; focus is visible; no axe violations on `/`.
- Reduced motion: no smooth scroll, no animated headline, no idle turn.
- Call and WhatsApp links use 994517986771. The form opens WhatsApp with the typed text.
- A translated post sets its `lang` and shows every Azerbaijani and Russian letter in the site font, with no fallback glyphs.
- The sitemap lists every page and post version. The versions of a translated post link each other with hreflang. RSS and structured data validate.
- Everything shown in the 3D also exists as text.
- No placeholder testimonials, post titles or prices on the live site.

## Left to the builder

Section layouts within the house rules, spacing, motion timing (the dealt signature: a masked headline), component split, the still-render script, link-preview image design, whether Diksiya joins the laptop (it needs a clean screenshot), copy drafts (always flagged for Elshan's edit), whether translated versions appear in RSS.

## Open items

Before building: the typeface. Elshan picks Geist, Onest, Inter, IBM Plex Sans or Commissioner in `fonts.html`.

Before launch:

- The domain (Elshan buys it). Canonical URLs, hreflang and RSS depend on it.
- Each client's OK to show their site. Time Academy's page shows named students with photos.
- Elshan's edit of the first post.
- Vercel project switched to the Astro build; Netlify retired after cutover.
