---
title: "How I built this website (and killed a horse)"
description: "How my portfolio got made: the version that looked like someone else's site, the chess knight I replaced with a processor, and a bug that took four tries."
date: 2026-12-22T09:02:00Z
topic: Front-end
tags: [Astro, portfolio website, Motion, TypeScript, Claude Code, web design]
lang: en
draft: false
---

Late one night I decided the buttons on this site should be magnetic, so they'd lean a little toward your mouse. It was too much, so I turned it down, and then I turned it down again. They move two pixels now. I doubt anyone has noticed, but that's more or less how the whole site got made.

## It almost looked like someone else's site

I started by collecting portfolios I liked and asking Claude for something calm in that direction. What came back was basically [Brittany Chiang's site](https://brittanychiang.com). If you've ever googled developer portfolios you've seen it, or one of the many copies of it. It's a great site, but it's hers, so I threw that version out.

What I went with was a black page with a few bright things on it. The plan even said there would be no light theme. Less than a week later I made the [home page](/) turn white halfway down, so don't trust my plans.

## Claude wrote most of it

I mostly asked for a few versions of something, picked one, and then asked for half of it to be taken out. A lot got taken out. There was a 3D laptop at the top that you could spin around with your mouse, and it lasted a few days. There was a big photo of me, which is also gone. For a while the [project pages](/work/qaqash/) opened by growing out of their cards, and the only place that still happens is the card for [my CV](/cv/).

## The horse

I play chess, so at some point there was a knight that jumped its way down the page as you scrolled, right above the footer. It was there for one evening before I asked for something else.

One of the other ideas had a bunch of wires going into a box, and to me it looked like a processor. So I asked what a processor made just for front-end would look like. It doesn't make any sense, and I knew that when I asked, but I liked it and it's what you'll see there now. Every tool gets its own small chip, and the big one has my name on it.

## The bug that wouldn't go away

If you reloaded the page while you were down at my work history, it flashed for a split second. We fixed it three times and it still flashed, so I put it in the backlog and moved on to other things. When I came back to it I gave Claude a few minutes and said we'd drop it if that didn't work. That was the time it worked.

## What it runs on

It's built with [Astro](https://astro.build), which turns everything into plain HTML. [Motion](https://motion.dev) and [Lenis](https://github.com/darkroomengineering/lenis) handle the animations and the smooth scrolling. It's hosted on GitHub Pages, so it costs me nothing and there's no server to look after. The code is [on GitHub](https://github.com/elshanx/elshanx.github.io) if you want to look around.

I'm going to try to post here every Sunday. If you want something to read before that, I also wrote about [the tools I use every day](/blog/tools-i-use-every-day/) and about [the time this site told AI agents I have zero years of experience](/blog/blank-for-ai-agents/).
