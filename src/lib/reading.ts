import { readingSeconds } from './posts.ts'

export interface ReadingProgress {
  seconds: number
  parts: number[]
}

const MIN_SECONDS = 90
const READING_SHARE = 0.7
const SECONDS_PER_PART = 3
const POSTS_BEFORE_INVITE = 3

export function requiredSeconds(body: string): number {
  return Math.max(MIN_SECONDS, Math.round(readingSeconds(body) * READING_SHARE))
}

export function isRead({ seconds, parts }: ReadingProgress, required: number): boolean {
  return seconds >= required && parts.length > 0 && parts.every((seen) => seen >= SECONDS_PER_PART)
}

export function addRead(reads: string[], slug: string): string[] {
  return reads.includes(slug) ? reads : [...reads, slug]
}

export function parseReads(stored: string | null): string[] {
  try {
    const value: unknown = JSON.parse(stored ?? '[]')
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

export function shouldInvite(reads: string[], wasInvited: boolean): boolean {
  return !wasInvited && reads.length >= POSTS_BEFORE_INVITE
}
