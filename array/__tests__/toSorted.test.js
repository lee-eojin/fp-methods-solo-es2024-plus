import { myToSorted } from '../toSorted.js';

describe('Array.prototype.toSorted 직접 구현', () => {
  test('정렬된 새 배열을 반환한다', () => {
    expect(myToSorted([3, 1, 2])).toEqual([1, 2, 3]);
  });

  test('비교 함수를 전달할 수 있다', () => {
    expect(myToSorted([3, 1, 2], (a, b) => b - a)).toEqual([3, 2, 1]);
  });

  test('원본 배열을 변경하지 않는다', () => {
    const original = [3, 1, 2];
    myToSorted(original);
    expect(original).toEqual([3, 1, 2]);
  });
});
