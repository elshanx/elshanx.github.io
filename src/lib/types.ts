export type Lang = 'en' | 'az' | 'ru'

export interface ExternalLink {
  label: string
  href: string
  display: string
}

export interface Site {
  handle: string
  fullName: string
  role: string
  intro: string
  city: string
  country: string
  timeZone: string
  utcOffsetLabel: string
  employer: string
  employerRole: string
  availability: string
  email: string
  phone: { display: string; digits: string }
  callHours: { from: number; to: number }
  links: ExternalLink[]
  recommendationsUrl: string
}

export interface ClientSite {
  slug: string
  name: string
  summary: string
  href: string
  display: string
  caseStudy?: string
  capture: { offset: number; hide: string[] }
}

export interface AlsoBuilt {
  name: string
  note: string
  href: string
  display: string
}

export interface Job {
  company: string
  role: string
  place: string
  years: string
  dates: string
  summary: string
  highlights: string[]
}

export interface Service {
  name: string
  note: string
  detail: string
}

export interface Testimonial {
  name: string
  title: string
  relation: string
  date: string
  pull?: string
  paragraphs: string[]
}

export interface CaseSection {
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
  media: { image: string; alt: string; video?: string }
  links: ExternalLink[]
  sections: CaseSection[]
}

export interface PostData {
  title: string
  description: string
  date: Date
  updated?: Date
  topic: string
  lang: Lang
  draft: boolean
}
