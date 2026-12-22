import { equal, ok } from 'node:assert/strict'
import { test } from 'node:test'
import { skills as cvSkills } from '../data/experience.ts'
import { narrowChip, wideChip } from '../data/processor.ts'
import { skills } from '../data/skills.ts'
import { processor } from './processor.ts'

for (const [name, layout] of [['wide', wideChip], ['narrow', narrowChip]] as const) {
  test(`the ${name} chip has one wire per tool and all wires finish by the end of the scroll`, () => {
    const { inputs, outputs, legs } = processor(layout)

    equal(inputs.length, layout.tools.length)
    equal(outputs.length, layout.outputs)
    equal(legs.length, inputs.length + outputs.length)
    ok([...inputs, ...outputs].every(({ start, end }) => start >= 0 && end <= 1))
  })
}

test('every tool on the chip is in the skills lists', () => {
  const known = [...skills, ...cvSkills].join(' ')
  ok(wideChip.tools.every((tool) => known.includes(tool)))
})
