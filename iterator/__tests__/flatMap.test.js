import { myIterFlatMap } from '../flatMap.js';

describe('Iterator.prototype.flatMap 직접 구현', () => {
  test('각 요소를 확장하고 평탄화한다', () => {
    const iter = [1, 2, 3].values();
    expect([...myIterFlatMap(iter, (x) => [x, x * 10])]).toEqual([1, 10, 2, 20, 3, 30]);
  });

  test('빈 배열을 반환하면 해당 요소가 제거된다', () => {
    const iter = [1, 2, 3].values();
    expect([...myIterFlatMap(iter, (x) => (x === 2 ? [] : [x]))]).toEqual([1, 3]);
  });
});
