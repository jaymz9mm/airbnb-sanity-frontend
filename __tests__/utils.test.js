import { isMultiple } from '../utils';

describe('isMultiple', () => {
  test('returns "s" for 0', () => {
    expect(isMultiple(0)).toBe('s');
  });

  test('returns "s" for values greater than 1', () => {
    expect(isMultiple(2)).toBe('s');
    expect(isMultiple(5)).toBe('s');
    expect(isMultiple(100)).toBe('s');
  });

  test('returns empty string for 1', () => {
    expect(isMultiple(1)).toBe('');
  });
});
