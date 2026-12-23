---
title: "My website told AI agents I have 0 years of experience"
description: "My scroll animations started at opacity 0, so anything that didn't scroll saw a black page and a row of zeros. Here's the CSS that fixed it."
date: 2026-12-22T09:00:00Z
topic: Front-end
tags: [AI agents, CSS animations, scroll-driven animations, IntersectionObserver, web accessibility, technical SEO]
lang: en
draft: false
---

I have six years of experience, and for a while my website was telling AI agents that I have zero. It said so in huge numbers, too: zero years building for the web, zero years in banking.

If you were a person you'd never see it. As you scroll down, the sections fade in and the numbers count up from 0, which is a pretty normal effect. But some AI agents don't scroll. They open the page, take one big screenshot and leave, and in that screenshot I had a headline, a lot of black, and a row of zeros.

## Why it happened

The text was always in the HTML, so a crawler that only reads the source was fine. The problem was anything that runs JavaScript like a browser but doesn't scroll like a person. To see what they see, I opened the page, didn't touch anything, and looked for elements that were nearly invisible. There were dozens.

Lighthouse didn't catch it either. It has a category for AI agents now, and my site passed it the whole time.

This is roughly what I had, and I think most sites with scroll animations have something like it:

```css
.reveal {
  opacity: 0;
  transform: translateY(24px);
}

.reveal.is-in {
  opacity: 1;
  transform: none;
  transition: 900ms;
}
```

The text stays hidden until a script says otherwise, so if the script never gets there, neither does the text.

## The fix

I flipped it. The finished page is the default now, and the animation only exists while it's playing:

```css
.reveal.is-in {
  animation: reveal 900ms backwards;
}

@keyframes reveal {
  from {
    opacity: 0.3;
    transform: translateY(24px);
  }
}
```

An `IntersectionObserver` adds the class when a section reaches the bottom edge of the screen. Before that the section is just sitting there, visible, but you can't see it because you haven't scrolled to it yet. It looks the same as before if you're a person. The numbers work the same way: the real one is in the HTML, and the counting only starts when you get there.

## A few other things I ran into

Images with `loading="lazy"` stay empty if nobody scrolls near them, so on bigger screens I now load the rest a second after the page is ready.

You can get the same problem with no JavaScript at all. With `animation-timeline: view()`, the first keyframe is held while the element is still below the screen, so starting from `opacity: 0` hides it. [Firefox supports it now too](https://www.firefox.com/en-US/firefox/159.0/releasenotes/), so I expect we'll see more of this.

Also, opacity multiplies, which I somehow forgot. I had a faded label inside a faded card, and it came out almost invisible even though both values looked fine on their own.

I didn't fix everything. My work history moves sideways as you scroll, so a screenshot still only gets the first job, and the rest has to come from the HTML.

## Checking your own site

Open your page, don't scroll, and paste this into the console:

```js
[...document.querySelectorAll('main *')].filter(
  (element) => element.innerText?.trim() && getComputedStyle(element).opacity < 0.3,
)
```

If the list is empty you're fine. Mine still has a few things in it, but they're small notes that only show up when you hover over a hobby, and I can live with that.
