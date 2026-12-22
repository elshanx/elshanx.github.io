# Backlog

- Pure black and white palette: move from dark navy to near-black and white, and keep blue only for the Call button. Show it as a live variant first, because it changes the whole site.
- Timeline reload flash: reload while scrolled to the résumé card and the white cards flash (part black strip, the "6" replays) about 1 second later. Not reproduced in devtools Chrome, Playwright or the user's Chrome via the extension: scroll, rail pose and focus are right from the first frame. Tried: pre-paint rail pose, no `will-change`, own scroll restore, hiding the page until scroll is back. Next: record with DevTools Performance (screenshots on) on the user's machine, test the built site and Safari, try without the per-card `filter`.
- Record a video of the site and put it in the GitHub README, once the portfolio work is done.
