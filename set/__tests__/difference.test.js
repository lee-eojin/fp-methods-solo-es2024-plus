import { myDifference } from '../difference.js';

describe('Set.prototype.difference 직접 구현', () => {
  test('A에는 있지만 B에는 없는 요소를 반환한다', () => {
    expect(myDifference(new Set([1, 2, 3]), new Set([2, 3, 4]))).toEqual(new Set([1]));
  });

  test('방향이 반대면 결과도 다르다', () => {
    expect(myDifference(new Set([2, 3, 4]), new Set([1, 2, 3]))).toEqual(new Set([4]));
  });

  test('B가 빈 Set이면 A 전체를 반환한다', () => {
    expect(myDifference(new Set([1, 2]), new Set())).toEqual(new Set([1, 2]));
  });
});
