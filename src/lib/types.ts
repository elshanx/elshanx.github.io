export type Lang = 'en' | 'az' | 'ru'
export type PageLang = Exclude<Lang, 'ru'>

interface ExternalLink {
  label: string
  href: string
  display: string
}

export interface Site {
  handle: string
  fullName: string
  headline: string
  blogTitle: string
  role: string
  intro: string
  bio: string
  city: string
  country: string
  email: string
  booking: string
  phone: { display: string; digits: string }
  links: ExternalLink[]
  recommendationsUrl: string
}

export interface PetProject {
  name: string
  href: string
  summary: string
  stack: string
}

export interface Tool {
  name: string
  href: string
  summary: string
  stack: string
  image: string
  alt: string
}

export interface ClientSite {
  slug: string
  name: string
  kind: string
  role: string
  summary: string
  href: string
  display: string
  caseStudy?: string
  capture?: { offset: number; hide: string[] }
}

export interface Job {
  company: string
  role: string
  place: string
  dates: string
  summary: string
  figure: { value: string; label: string }
  highlights: string[]
  stack: string[]
}

export type CvEntry = Pick<Job, 'company' | 'role' | 'place' | 'dates' | 'highlights'>

export interface Service {
  name: string
  problem: string
  work: string
  result: string
  company: string
}

export interface Offer {
  slug: string
  name: string
  text: string
  proof: string
  image: string
  alt: string
  link: { label: string; href: string }
  message: string
}

interface SystemExample {
  name: string
  steps: [name: string, note: string][]
}

export interface HireCopy {
  path: string
  title: string
  description: string
  headline: string
  intro: string
  start: string
  write: string
  book: string
  call: string
  hello: string
  opening: string
  calling: string
  other: { lang: PageLang; label: string; path: string }
  offersTitle: string
  ask: string
  offers: Offer[]
  systems: { title: string; text: string; examples: SystemExample[]; more: string; ask: string; message: string }
  stepsTitle: string
  steps: { name: string; text: string }[]
  questionsTitle: string
  questions: { question: string; answer: string }[]
}

export interface Testimonial {
  name: string
  title: string
  relation: string
  date: string
  pull: string
  paragraphs: string[]
}

interface CaseSection {
  heading: string
  paragraphs: string[]
}

export interface Project {
  slug: string
  title: string
  period: string
  role: string
  summary: string
  stack: string[]
  inProgress: boolean
  search: { title: string; description?: string }
  media: { image: string; alt: string; video?: string; page?: string; card?: string }
  links: ExternalLink[]
  sections: CaseSection[]
}

export interface PostData {
  title: string
  searchTitle?: string
  description: string
  date: Date
  updated?: Date
  topic: string
  tags: string[]
  lang: Lang
  draft: boolean
}

export interface Hobby {
  before?: string
  name: string
  after?: string
  now?: string
  href?: string
}
