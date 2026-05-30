import { safeEvaluate, formatResult } from './calculate';

describe('safeEvaluate', () => {
  test('basic addition', () => {
    expect(safeEvaluate('2+2')).toBe(4);
  });

  test('basic subtraction', () => {
    expect(safeEvaluate('10-3')).toBe(7);
  });

  test('basic multiplication', () => {
    expect(safeEvaluate('4*5')).toBe(20);
  });

  test('basic division', () => {
    expect(safeEvaluate('20/4')).toBe(5);
  });

  test('decimal arithmetic', () => {
    expect(safeEvaluate('1.5+2.3')).toBeCloseTo(3.8);
  });

  test('floating point fix: 0.1 + 0.2', () => {
    expect(safeEvaluate('0.1+0.2')).toBeCloseTo(0.3);
  });

  test('chained operations', () => {
    expect(safeEvaluate('2+3*4')).toBe(14);
  });

  test('parentheses', () => {
    expect(safeEvaluate('(2+3)*4')).toBe(20);
  });

  test('division by zero returns null', () => {
    expect(safeEvaluate('10/0')).toBeNull();
  });

  test('empty string returns null', () => {
    expect(safeEvaluate('')).toBeNull();
  });

  test('invalid expression returns null', () => {
    expect(safeEvaluate('abc')).toBeNull();
  });

  test('double operator returns null', () => {
    expect(safeEvaluate('2++2')).toBeNull();
  });

  test('negative numbers', () => {
    expect(safeEvaluate('-5+3')).toBe(-2);
  });

  test('complex expression', () => {
    expect(safeEvaluate('(10+5)/(3-2)')).toBe(15);
  });

  test('spaces are handled', () => {
    expect(safeEvaluate(' 10 + 5 ')).toBe(15);
  });

  test('handles display symbols × and ÷', () => {
    expect(safeEvaluate('5 × 3')).toBe(15);
    expect(safeEvaluate('10 ÷ 2')).toBe(5);
  });
});

describe('formatResult', () => {
  test('formats whole numbers', () => {
    expect(formatResult(42)).toBe('42');
  });

  test('formats decimals without trailing zeros', () => {
    expect(formatResult(3.50)).toBe('3.5');
  });

  test('formats zero', () => {
    expect(formatResult(0)).toBe('0');
  });

  test('handles null', () => {
    expect(formatResult(null)).toBe('Error');
  });

  test('handles undefined', () => {
    expect(formatResult(undefined)).toBe('Error');
  });

  test('handles NaN', () => {
    expect(formatResult(NaN)).toBe('Error');
  });

  test('formats large numbers in scientific notation', () => {
    expect(formatResult(1000000000)).toBe('1.0000e+9');
  });

  test('formats very large numbers in scientific notation', () => {
    expect(formatResult(9999999999)).toBe('1.0000e+10');
  });
});
