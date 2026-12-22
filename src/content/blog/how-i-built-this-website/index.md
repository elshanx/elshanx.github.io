---
title: "How I built this website: 133 commits and one dead horse"
description: "A chess knight that lived for 66 minutes, a 3D laptop nobody will ever see, and a front-end processor that makes no sense. How this site was made."
date: 2026-12-22T09:02:00Z
topic: Front-end
tags: [Astro, portfolio website, Motion, TypeScript, Claude Code, web design]
lang: en
draft: false
---

At 00:55 on a Monday morning, I made the buttons on this site magnetic. They move a little toward your mouse. At 00:56 I decided that they moved too much. At 00:57 I decided it again.

They now move 2 pixels. Nobody has ever noticed. You can go and check, I will wait.

This is how the whole site was made. It took one week and 133 commits, and 86 of those were on the same Monday.

## The first version was somebody else's website

I collected nine sites that I liked and asked for something calm. The first mockup was calm. It was also [Brittany Chiang's website](https://brittanychiang.com).

If you have ever searched for "developer portfolio", you know it. It is so good that a large part of the internet is a copy of it. I did not want to be number forty thousand, so that mockup went in the bin.

The second idea was a dark room with a few lit things in it. It had one strict rule in the plan: no light theme, the site is dark only.

Scroll down the [home page](/) past my work history and it turns completely white. The rule lasted six days.

## Who did the typing

Claude wrote most of the code. I did the part where you say "no".

It is a real job. I ask for three versions of a section, pick one, take a piece of another, and then remove half of what is left. Some things that you will never see:

1. A 3D laptop in the first screen that you could turn with your mouse. It was removed after three days.
2. A big photo of my face. It went ten minutes after the laptop.
3. A page that opened by growing out of a card. I tried it on every project and removed it 18 minutes later. The [CV](/cv/) card still does it.

If you want to know what I like, look at the site. If you want to know what I am like, look at the git log.

## The horse

There was an empty space above the footer. I play chess, so a knight walked across it while you scrolled, square by square, all the way down.

It lived for 66 minutes.

It was pretty, and I asked for something else. One of the new ideas had a lot of wires going into a box. It looked like a processor. I wondered what a processor would look like if it was made only for front-end. This makes no sense, a processor does not care about your CSS. I wrote "it's absurd, but yeah, let's try it".

It is there now. Fourteen small chips with names like React and TypeScript send power into one big chip with my name on it, and then into the footer. There is a test that checks that no two wires touch. I have shipped things with less testing than this drawing.

## The flash

If you scrolled down and pressed reload, the work history blinked for a moment. You had to look for it. I looked for it a lot.

It took four fixes on two days. The first three were very logical and did not work. Before the last one I gave it a deadline: a few minutes, and if it still blinks, it goes to the backlog and we all move on with our lives.

It stopped blinking. Nobody will ever thank me for this, because there is nothing to see.

## The boring part, which is the good part

- [Astro](https://astro.build) makes plain HTML files. There is no React here.
- [Motion](https://motion.dev) and [Lenis](https://github.com/darkroomengineering/lenis) do the movement and the smooth scroll. The animations are small TypeScript files.
- All the JavaScript on the site is about 45 KB compressed.
- GitHub Pages hosts it for free. I have no server, so nothing can wake me up at night except the buttons.

The [code is public](https://github.com/elshanx/elshanx.github.io), including all 133 commits. If you find the one from 00:57, please say nothing.

I will write here on Sundays. Two more posts are up already: [the tools I use every day](/blog/tools-i-use-every-day/), one of which talks like an aircraft manual, and [how this site told AI agents that I have zero years of experience](/blog/blank-for-ai-agents/).
