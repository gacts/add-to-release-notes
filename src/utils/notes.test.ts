import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { buildBody, shouldSkip } from './notes.ts'

describe('shouldSkip', () => {
  for (const [name, content, pattern, want] of [
    ['regex match', 'Build #42 done', '## Build #\\d+|Build #\\d+', true],
    ['plain string match', 'Deployment info here', 'Deployment info', true],
    ['no match', 'nothing here', 'missing', false],
    ['empty content', '', 'anything', false],
    ['empty pattern', 'anything', '', false],
    ['invalid regex falls back to substring', 'has a [bracket', '[bracket', true],
  ] satisfies Array<[name: string, content: string, pattern: string, want: boolean]>) {
    test(`${name}`, () => {
      assert.strictEqual(shouldSkip(content, pattern), want)
    })
  }
})

describe('buildBody', () => {
  for (const [name, prepend, current, append, want] of [
    ['prepend only, with current', 'PRE', 'BODY', '', 'PRE\n\nBODY'],
    ['prepend only, empty current', 'PRE', '', '', 'PRE'],
    ['append only, with current', '', 'BODY', 'APP', 'BODY\n\nAPP'],
    ['append only, empty current', '', '', 'APP', 'APP'],
    ['both, with current', 'PRE', 'BODY', 'APP', 'PRE\n\nBODY\n\nAPP'],
    ['both, empty current', 'PRE', '', 'APP', 'PRE\n\nAPP'],
    ['none', '', '', '', ''],
  ] satisfies Array<[name: string, prepend: string, current: string, append: string, want: string]>) {
    test(`${name}`, () => {
      assert.strictEqual(buildBody({ prepend, current, append }), want)
    })
  }
})
