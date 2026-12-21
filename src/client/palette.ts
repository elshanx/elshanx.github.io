type Shift = 'fade' | 'flip'

export const TOKENS: [string, string, string, Shift][] = [
  ['--bg', '#000000', '#ffffff', 'fade'],
  ['--surface', '#0d0d0d', '#f2f2f2', 'fade'],
  ['--disabled', '#1f1f1f', '#e6e6e6', 'fade'],
  ['--rule-color', '#333333', '#c4c4c4', 'fade'],
  ['--ink', '#ffffff', '#000000', 'flip'],
  ['--muted', '#7a7a7a', '#6b6b6b', 'flip'],
  ['--accent', '#ffffff', '#000000', 'flip'],
  ['--accent-ink', '#000000', '#ffffff', 'flip'],
  ['--accent-hover', '#d4d4d4', '#2b2b2b', 'flip'],
  ['--accent-press', '#a8a8a8', '#555555', 'flip'],
  ['--hover-muted', '#555555', '#9a9a9a', 'flip'],
]
