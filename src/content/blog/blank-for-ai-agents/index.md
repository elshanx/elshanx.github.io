---
title: "My website told AI agents I have 0 years of experience"
description: "My scroll animations started at opacity 0. People saw a nice fade. AI agents saw a black page and a row of zeros. Here is the CSS that fixed it."
date: 2026-12-22T09:00:00Z
topic: Front-end
tags: [AI agents, CSS animations, scroll-driven animations, IntersectionObserver, web accessibility, technical SEO]
lang: en
draft: false
---

I have six years of experience. My website told every robot that visited that I have zero.

It said so in very large numbers. Zero years building for the web. Zero years in banking. 0+ modules, and I would like to point out the plus.

People never saw this. When a person scrolls, my sections fade in and the numbers count up from 0. It is a nice effect. I was proud of it.

But some AI agents do not scroll. They open the page, take one picture of all of it and leave. They got my headline, a long black void, and the zeros. As a portfolio it was a strong artistic statement.

## The text was there the whole time

A crawler that reads only the HTML had no problem. All the words were in the file. A script hid them later.

The victims were in the middle: tools that run JavaScript like a browser and then do not scroll like a person. To check, I opened my page, kept my hands off the mouse, and listed every element that was close to invisible.

Lighthouse did not warn me. It has a category for agents now, and it gave my void 100 out of 100.

## How to hide a website from robots

This is what I had. It is very common:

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

Read it as a contract. The text is invisible until further notice. If the script never sends the notice, that is your website now.

## How to stop

Turn it around. The finished page is the normal state, and the effect exists only while it plays:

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

An `IntersectionObserver` adds the class when a section touches the bottom edge of the screen. Until then the section sits below the screen, fully visible, with nobody looking at it. You see the same movement as before. The robot sees a page.

The numbers work the same way now. The real one is in the HTML, and the count from 0 starts only when you are there to enjoy it.

## Three more ways to disappear

1. Pictures with `loading="lazy"` stay empty until somebody scrolls near them. On wide screens I now load the rest one second after the page is done.
2. CSS can do this without any JavaScript. `animation-timeline: view()` holds the first keyframe while the element is below the screen, so `opacity: 0` there gives you the same void, natively. [Firefox 159 added support](https://www.firefox.com/en-US/firefox/159.0/releasenotes/), it [works in all the major browsers now](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline), and I expect many beautiful black pages.
3. Opacities multiply. I had a card at 0.3 with a label at 0.6 inside it. The label came out at 0.18. No line of CSS admitted to this.

One part still needs a scroll. My work history moves sideways while you scroll down, so a robot meets my first job and has to read the HTML for the others. We are still negotiating.

## Check if you exist

Open your site, do not scroll, and paste this in the console:

```js
[...document.querySelectorAll('main *')].filter(
  (element) => element.innerText?.trim() && getComputedStyle(element).opacity < 0.3,
)
```

An empty list means that robots can see you. Mine had 38 elements in it. Now it has five, and those are small lines that appear when you point at a hobby.

I have experience again. All six years came back at once.
