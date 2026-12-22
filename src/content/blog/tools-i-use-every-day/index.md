---
title: "My daily AI tools, one of which talks like an aircraft manual"
description: "Claude Code, Wispr Flow, Gemini and the skills I really use every day, plus the one file that matters more than all of them. My setup in December 2026."
date: 2026-12-22T09:01:00Z
topic: Tools
tags: [Claude Code, Wispr Flow, Gemini, CLAUDE.md, Claude skills, Context7, developer tools]
lang: en
draft: false
---

I asked Claude to answer me in the language of aircraft maintenance manuals. It was one of my better decisions this year.

The language is real. It is called Simplified Technical English. Short sentences, one fact in each, no poetry. If it is clear enough for the person who fixes the engine, it is clear enough for me and my CSS.

The rest of the setup is a bit more normal.

## Claude Code

This is where the work happens. I live in the desktop app and visit the CLI sometimes, like a relative.

The important part is a text file. `CLAUDE.md` is what Claude reads before it touches my code. Mine says:

- keep files under 150 lines
- write no comments
- test a change before you call it done
- write commit messages like I do, short and in lowercase

The last one is so that nobody can tell us apart in the git log.

## Wispr Flow

I talk and [Wispr Flow](https://wisprflow.ai) types. Most of my prompts are spoken now, so from the next room it sounds like I am arguing with a plant.

It is very good. It is not perfect. A draft of this site had a chess knight that crossed the screen while you scrolled. I said "replace the knight". Wispr Flow wrote "replace the night".

I would have asked questions. Claude just removed the horse.

## Gemini

I use Gemini every day too. Claude knows. We do not talk about it.

## Skills

A skill is a text file with instructions that Claude loads when a task needs it. It is like sending it to a course, except that it pays attention. I have installed far too many, and these are the ones that work for a living:

1. [Impeccable](https://github.com/pbakaus/impeccable) is for design. I call it more than any other. It knows what a generic AI page looks like and refuses to make one.
2. [Superpowers](https://github.com/obra/superpowers) is for bigger work. It makes Claude write a plan and a failing test before any code, like a responsible adult.
3. [Ponytail](https://github.com/DietrichGebert/ponytail) tells Claude to be a lazy senior developer. Its best pull requests are red.
4. Humanizer removes the phrases that make a text sound like a chatbot. It has 26 rules, and it is right about all of them, which is annoying.
5. [claude-seo](https://github.com/AgriciDaniel/claude-seo) checks a site before Google gets the chance.

I also connected [Context7](https://context7.com), so Claude reads the current documentation of a library. Before that it worked from memory, with enormous confidence.

## If you copy one thing

Copy the text file. Tools change every month, and half of this list will look old by summer. "Test it before you call it done" has been good advice for longer than any of us have had a laptop.
