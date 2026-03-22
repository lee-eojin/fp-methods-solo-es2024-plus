import { myFind } from '../find.js';

describe('Array.prototype.find 직접 구현', () => {
  test('조건을 만족하는 첫 번째 요소를 반환한다', () => {
    expect(myFind([1, 2, 3, 4], (x) => x > 2)).toBe(3);
  });

  test('조건을 만족하는 요소가 없으면 undefined를 반환한다', () => {
    expect(myFind([1, 2, 3], (x) => x > 10)).toBeUndefined();
  });

  test('빈 배열이면 undefined를 반환한다', () => {
    expect(myFind([], (x) => x > 0)).toBeUndefined();
  });
});
