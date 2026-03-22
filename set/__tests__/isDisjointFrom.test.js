import { myIsDisjointFrom } from '../isDisjointFrom.js';

describe('Set.prototype.isDisjointFrom 직접 구현', () => {
  test('공통 요소가 없으면 true', () => {
    expect(myIsDisjointFrom(new Set([1, 2]), new Set([3, 4]))).toBe(true);
  });

  test('공통 요소가 있으면 false', () => {
    expect(myIsDisjointFrom(new Set([1, 2]), new Set([2, 3]))).toBe(false);
  });

  test('빈 Set끼리는 true', () => {
    expect(myIsDisjointFrom(new Set(), new Set())).toBe(true);
  });
});
