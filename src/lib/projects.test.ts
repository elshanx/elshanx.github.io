import { test } from 'node:test'
import { deepEqual, equal } from 'node:assert/strict'
import { getProject, nextProject, projectSlugs, sideProjects } from './projects.ts'

test('getProject finds by slug', () => {
  equal(getProject('frontpage')?.title, 'frontpage')
})

test('getProject returns undefined for unknown slug', () => {
  equal(getProject('nope'), undefined)
})

test('nextProject wraps from last to first', () => {
  equal(nextProject('qaqash').slug, 'dayaq')
})

test('nextProject moves forward', () => {
  equal(nextProject('dayaq').slug, 'frontpage')
})

test('projectSlugs keeps content order', () => {
  deepEqual(projectSlugs(), ['dayaq', 'frontpage', 'qaqash'])
})

test('side projects link to their source code', () => {
  deepEqual(
    sideProjects().map(({ name, href }) => [name, href]),
    [
      ['qaqash', 'https://github.com/elshanx/qaqash'],
      ['frontpage', 'https://github.com/elshanx/frontpage'],
      ['devports', 'https://github.com/elshanx/devports'],
      ['devclean', 'https://github.com/elshanx/devclean'],
    ],
  )
})
