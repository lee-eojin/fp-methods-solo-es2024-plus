import { myIterMap } from '../map.js';

describe('Iterator.prototype.map 직접 구현', () => {
  test('각 요소를 변환한 이터레이터를 반환한다', () => {
    const iter = [1, 2, 3].values();
    expect([...myIterMap(iter, (x) => x * 10)]).toEqual([10, 20, 30]);
  });

  test('게으른 평가: 소비하기 전까지 실행되지 않는다', () => {
    let count = 0;
    const iter = [1, 2, 3].values();
    const mapped = myIterMap(iter, (x) => { count++; return x; });
    expect(count).toBe(0);
    [...mapped];
    expect(count).toBe(3);
  });

  test('빈 이터레이터면 빈 결과를 반환한다', () => {
    const iter = [].values();
    expect([...myIterMap(iter, (x) => x)]).toEqual([]);
  });
});
