import { myFindIndex } from '../findIndex.js';

describe('Array.prototype.findIndex 직접 구현', () => {
  test('조건을 만족하는 첫 번째 인덱스를 반환한다', () => {
    expect(myFindIndex([1, 2, 3, 4], (x) => x > 2)).toBe(2);
  });

  test('조건을 만족하는 요소가 없으면 -1을 반환한다', () => {
    expect(myFindIndex([1, 2, 3], (x) => x > 10)).toBe(-1);
  });

  test('빈 배열이면 -1을 반환한다', () => {
    expect(myFindIndex([], (x) => x > 0)).toBe(-1);
  });
});
