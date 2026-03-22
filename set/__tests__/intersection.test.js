import { myIntersection } from '../intersection.js';

describe('Set.prototype.intersection 직접 구현', () => {
  test('두 Set의 교집합을 반환한다', () => {
    expect(myIntersection(new Set([1, 2, 3]), new Set([2, 3, 4]))).toEqual(new Set([2, 3]));
  });

  test('공통 요소가 없으면 빈 Set을 반환한다', () => {
    expect(myIntersection(new Set([1, 2]), new Set([3, 4]))).toEqual(new Set());
  });

  test('원본 Set을 변경하지 않는다', () => {
    const a = new Set([1, 2, 3]);
    myIntersection(a, new Set([2]));
    expect(a).toEqual(new Set([1, 2, 3]));
  });
});
