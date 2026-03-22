import { myIsSubsetOf } from '../isSubsetOf.js';

describe('Set.prototype.isSubsetOf 직접 구현', () => {
  test('A의 모든 요소가 B에 포함되면 true', () => {
    expect(myIsSubsetOf(new Set([1, 2]), new Set([1, 2, 3]))).toBe(true);
  });

  test('A에 B에 없는 요소가 있으면 false', () => {
    expect(myIsSubsetOf(new Set([1, 4]), new Set([1, 2, 3]))).toBe(false);
  });

  test('빈 Set은 모든 Set의 부분집합이다', () => {
    expect(myIsSubsetOf(new Set(), new Set([1, 2]))).toBe(true);
  });

  test('같은 Set은 부분집합이다', () => {
    expect(myIsSubsetOf(new Set([1, 2]), new Set([1, 2]))).toBe(true);
  });
});
