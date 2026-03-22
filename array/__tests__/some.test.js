import { mySome } from '../some.js';

describe('Array.prototype.some 직접 구현', () => {
  test('하나라도 조건을 만족하면 true를 반환한다', () => {
    expect(mySome([1, 2, 3], (x) => x > 2)).toBe(true);
  });

  test('모두 조건을 만족하지 않으면 false를 반환한다', () => {
    expect(mySome([1, 2, 3], (x) => x > 10)).toBe(false);
  });

  test('빈 배열이면 false를 반환한다', () => {
    expect(mySome([], (x) => x > 0)).toBe(false);
  });
});
