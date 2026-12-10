import { isMultiple } from './utils'

describe('isMultiple', () => {
  it('should return "s" when value is 0', () => {
    expect(isMultiple(0)).toBe('s')
  })

  it('should return empty string when value is 1', () => {
    expect(isMultiple(1)).toBe('')
  })

  it('should return "s" when value is 2', () => {
    expect(isMultiple(2)).toBe('s')
  })

  it('should return "s" when value is 100', () => {
    expect(isMultiple(100)).toBe('s')
  })

  it('should return empty string for negative numbers', () => {
    expect(isMultiple(-1)).toBe('')
    expect(isMultiple(-5)).toBe('')
  })

  it('should return "s" for large numbers', () => {
    expect(isMultiple(1000)).toBe('s')
  })
})
