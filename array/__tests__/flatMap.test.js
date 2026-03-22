import { myFlatMap } from '../flatMap.js';

describe('Array.prototype.flatMap 직접 구현', () => {
  test('각 요소를 배열로 변환한 뒤 1단계 평탄화한다', () => {
    expect(myFlatMap([1, 2, 3], (x) => [x, x * 2])).toEqual([1, 2, 2, 4, 3, 6]);
  });

  test('빈 배열을 반환하면 해당 요소가 제거된다 (필터 효과)', () => {
    expect(myFlatMap([1, 2, 3, 4], (x) => (x % 2 === 0 ? [x] : []))).toEqual([2, 4]);
  });

  test('2단계 이상 중첩은 평탄화하지 않는다', () => {
    expect(myFlatMap([1, 2], (x) => [[x]])).toEqual([[1], [2]]);
  });

  test('빈 배열이면 빈 배열을 반환한다', () => {
    expect(myFlatMap([], (x) => [x])).toEqual([]);
  });
});
