import { test } from 'node:test'
import { deepEqual } from 'node:assert/strict'
import { jobYears } from './job-dates.ts'

test('a finished job spans its two years', () => {
  deepEqual(jobYears('December 2021 – December 2023'), { start: '2021', range: '2021—2023' })
})

test('a current job ends now', () => {
  deepEqual(jobYears('December 2023 – present'), { start: '2023', range: '2023—now' })
})
