import { myEvery } from '../every.js';

describe('Array.prototype.every 직접 구현', () => {
  test('모든 요소가 조건을 만족하면 true를 반환한다', () => {
    expect(myEvery([2, 4, 6], (x) => x % 2 === 0)).toBe(true);
  });

  test('하나라도 만족하지 않으면 false를 반환한다', () => {
    expect(myEvery([2, 3, 6], (x) => x % 2 === 0)).toBe(false);
  });

  test('빈 배열이면 true를 반환한다 (vacuous truth)', () => {
    expect(myEvery([], (x) => x > 0)).toBe(true);
  });
});
