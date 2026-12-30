import { describe, expect, it } from 'vitest'
import { formatTime } from './formatTime'

describe('formatTime', () => {
  it.each([
    [0, '0.00'],
    [9550, '9.55'],
    [59994, '59.99'],
    [59995, '1:00.00'],
    [60000, '1:00.00'],
    [65230, '1:05.23'],
    [119999, '2:00.00'],
    [7265430, '121:05.43'],
  ])('formats %i milliseconds as %s', (ms, expected) => {
    expect(formatTime(ms)).toBe(expected)
  })
})
