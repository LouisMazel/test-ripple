import { expect, it } from 'vitest'
import { next, validate } from './index'

it('validates a release', () => {
  expect(validate({ name: 'app', version: '1.2.3' })).toEqual([])
  expect(validate({ name: 'app', version: 'nope' })).toEqual(['invalid semver'])
})

it('computes the next version', () => {
  expect(next({ name: 'app', version: '1.2.3' }, 'minor')).toBe('1.3.0')
})
