import type { Hobby } from '../lib/types.ts'

export const hobbies: Hobby[] = [
  { lead: 'Outside of work, I’m usually playing', name: 'guitar', end: ',', note: 'E', hz: 82.41 },
  { lead: 'getting into a game of', name: 'chess', end: ',', note: 'A', hz: 110 },
  { lead: 'or', name: 'reading', end: '.', note: 'D', hz: 146.83 },
  { lead: 'I also spend a fair amount of time', name: 'gaming', end: ',', note: 'G', hz: 196 },
  {
    lead: 'catching up on',
    name: 'movies and shows',
    end: ',',
    note: 'B',
    hz: 246.94,
    link: { label: 'My films on Letterboxd', href: 'https://letterboxd.com/elshanx/' },
  },
  { lead: 'and watching way too much', name: 'tech content', end: '.', note: 'E', hz: 329.63 },
]
