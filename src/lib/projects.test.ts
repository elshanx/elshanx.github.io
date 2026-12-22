import { test } from 'node:test'
import { deepEqual, equal } from 'node:assert/strict'
import { getProject, nextProject, projectSlugs, petProjects } from './projects.ts'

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

test('pet projects link to their source code', () => {
  deepEqual(
    petProjects().map(({ name, href }) => [name, href]),
    [
      ['qaqash', 'https://github.com/elshanx/qaqash'],
      ['frontpage', 'https://github.com/elshanx/frontpage'],
      ['devports', 'https://github.com/elshanx/devports'],
      ['devclean', 'https://github.com/elshanx/devclean'],
      ['az-jobs-mcp', 'https://github.com/elshanx/az-jobs-mcp'],
      ['chronosphere', 'https://github.com/elshanx/chronosphere'],
      ['portfolio', 'https://github.com/elshanx/elshanx.github.io'],
    ],
  )
})
