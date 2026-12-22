---
title: "I made Claude talk like an aircraft manual"
searchTitle: "Claude Code and other AI tools I use every day"
description: "The AI tools I use every day: Claude Code, Wispr Flow, Gemini and a few skills, plus the text file that makes the biggest difference."
date: 2026-12-22T09:01:00Z
topic: Tools
tags: [Claude Code, Wispr Flow, Gemini, CLAUDE.md, Claude skills, Context7, developer tools]
lang: en
draft: false
---

Claude answers me in the language they use for aircraft maintenance manuals. It's a real thing called Simplified Technical English, and it was made so that a mechanic can't misread an instruction. I set it up so the answers would be short and clear, and they are. Some of the replies do sound like I'm about to change a landing gear.

## Claude Code

This is where I do most of my work, usually in the desktop app and sometimes in the terminal.

What makes the biggest difference is a plain text file called `CLAUDE.md`, which Claude reads before it touches anything. Mine says to keep files under 150 lines, to leave out comments, and to check that a change works before telling me it's done. It also tells Claude to write commit messages the way I do, short and lowercase, so good luck working out which ones are mine.

## Wispr Flow

I don't type most of my prompts anymore. I talk, and [Wispr Flow](https://wisprflow.ai) turns it into text. It's very good, but it does mishear things. When I wanted to get rid of a chess knight on this site I said "replace the knight", and it wrote "replace the night". Claude worked out what I meant and removed the horse.

## Gemini

I use Gemini every day as well. Claude doesn't need to know about this.

## Skills

Skills are instructions that Claude loads when a task needs them. I've installed far too many and I keep coming back to the same few.

[Impeccable](https://github.com/pbakaus/impeccable) is the one I call the most. It's for design, and it's good at catching the stuff that makes a page look AI-generated. For bigger work I use [Superpowers](https://github.com/obra/superpowers), which makes Claude write a plan and a failing test before it starts coding. [Ponytail](https://github.com/DietrichGebert/ponytail) does the opposite job and tells it to be lazy, so I get less code to read.

There's also Humanizer, which removes the phrases that make text sound like a chatbot, and [claude-seo](https://github.com/AgriciDaniel/claude-seo), which I used to check this site. And I have [Context7](https://context7.com) connected so that Claude reads the current docs for a library, because otherwise it goes from memory and is very confident about it.

If you only take one thing from this, write the text file. Everything else on this list will probably be different by next summer.
