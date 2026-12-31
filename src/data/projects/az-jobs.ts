import type { Project } from '../../lib/types.ts'

export const azJobs: Project = {
  slug: 'az-jobs',
  title: 'az-jobs',
  period: '2026',
  role: 'Personal project',
  summary: 'Job search for Azerbaijan: a web app that takes questions in your own words, and an MCP server for AI assistants.',
  stack: ['Next.js 16', 'AI SDK', 'MCP', 'TanStack Query', 'Upstash Redis'],
  inProgress: false,
  search: {
    title: 'az-jobs: AI job search for Azerbaijan · Elshan Alkhabaz',
    description: 'az-jobs is a web app that finds jobs in Azerbaijan from a question in your own words, built with Next.js on an open source MCP server for four job sites.',
  },
  media: { image: 'work/az-jobs.webp', alt: 'A recorded az-jobs answer to “Find accountant jobs in Baku”, with the search step and text on the left and job cards on the right', page: 'pages/az-jobs.jpg' },
  links: [
    { label: 'Live app', href: 'https://az-jobs-chat.netlify.app', display: 'az-jobs-chat.netlify.app' },
    { label: 'Source', href: 'https://github.com/elshanx/az-jobs-mcp', display: 'github.com/elshanx/az-jobs-mcp' },
  ],
  sections: [
    {
      heading: 'Overview',
      paragraphs: [
        'Ask for a job the way you would ask a person. The app searches jobsearch.az, shows each step while it works, and streams an answer next to job cards that link to the original posts.',
        'It runs on az-jobs-mcp, a server I publish on npm that lets AI assistants search jobsearch.az, Glorri, Staffy and SmartJob. The server needs no login or API key. The web app covers jobsearch.az only, and neither is an official product of these sites.',
      ],
    },
    {
      heading: 'My role',
      paragraphs: ['A personal project. The server and the web app are open source and share one repository.'],
    },
    {
      heading: 'Key decisions',
      paragraphs: [
        'The app runs on free plans, so each visitor gets three AI questions a day. After that it falls back to a normal search. The first screen has recorded answers to real questions, which you can open without using any of the three.',
        'The normal search loads more jobs as you scroll. In a test with almost 2,000 real posts, it stayed at 60 frames a second in Chrome with the processor slowed four times.',
        'In a quality test, 16 of 20 real questions got a good answer. The README of the web app lists the failures.',
      ],
    },
    {
      heading: 'Status',
      paragraphs: ['Live on Netlify. The model is gpt-oss-120b on Groq.'],
    },
  ],
}
