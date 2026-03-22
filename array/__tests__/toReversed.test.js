import { myToReversed } from '../toReversed.js';

describe('Array.prototype.toReversed 직접 구현', () => {
  test('뒤집힌 새 배열을 반환한다', () => {
    expect(myToReversed([1, 2, 3])).toEqual([3, 2, 1]);
  });

  test('원본 배열을 변경하지 않는다', () => {
    const original = [1, 2, 3];
    myToReversed(original);
    expect(original).toEqual([1, 2, 3]);
  });

  test('빈 배열이면 빈 배열을 반환한다', () => {
    expect(myToReversed([])).toEqual([]);
  });
});
