import { myIsSupersetOf } from '../isSupersetOf.js';

describe('Set.prototype.isSupersetOf 직접 구현', () => {
  test('B의 모든 요소가 A에 포함되면 true', () => {
    expect(myIsSupersetOf(new Set([1, 2, 3]), new Set([1, 2]))).toBe(true);
  });

  test('B에 A에 없는 요소가 있으면 false', () => {
    expect(myIsSupersetOf(new Set([1, 2]), new Set([1, 3]))).toBe(false);
  });

  test('모든 Set은 빈 Set의 상위집합이다', () => {
    expect(myIsSupersetOf(new Set([1, 2]), new Set())).toBe(true);
  });
});
