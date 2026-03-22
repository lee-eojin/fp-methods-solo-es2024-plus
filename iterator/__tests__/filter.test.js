import { myIterFilter } from '../filter.js';

describe('Iterator.prototype.filter 직접 구현', () => {
  test('조건을 만족하는 요소만 반환한다', () => {
    const iter = [1, 2, 3, 4, 5].values();
    expect([...myIterFilter(iter, (x) => x % 2 === 0)]).toEqual([2, 4]);
  });

  test('게으른 평가: 소비하기 전까지 실행되지 않는다', () => {
    let count = 0;
    const iter = [1, 2, 3].values();
    const filtered = myIterFilter(iter, (x) => { count++; return x > 1; });
    expect(count).toBe(0);
    [...filtered];
    expect(count).toBe(3);
  });

  test('조건을 만족하는 요소가 없으면 빈 결과를 반환한다', () => {
    const iter = [1, 2, 3].values();
    expect([...myIterFilter(iter, (x) => x > 10)]).toEqual([]);
  });
});
