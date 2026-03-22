import { myToArray } from '../toArray.js';

describe('Iterator.prototype.toArray 직접 구현', () => {
  test('이터레이터의 모든 요소를 배열로 반환한다', () => {
    const iter = [1, 2, 3].values();
    expect(myToArray(iter)).toEqual([1, 2, 3]);
  });

  test('빈 이터레이터면 빈 배열을 반환한다', () => {
    const iter = [].values();
    expect(myToArray(iter)).toEqual([]);
  });
});
