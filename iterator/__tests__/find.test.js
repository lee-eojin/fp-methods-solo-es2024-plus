import { myIterFind } from '../find.js';

describe('Iterator.prototype.find 직접 구현', () => {
  test('조건을 만족하는 첫 번째 요소를 반환한다', () => {
    const iter = [1, 2, 3].values();
    expect(myIterFind(iter, (x) => x > 1)).toBe(2);
  });

  test('조건을 만족하는 요소가 없으면 undefined', () => {
    const iter = [1, 2, 3].values();
    expect(myIterFind(iter, (x) => x > 10)).toBeUndefined();
  });

  test('찾으면 나머지는 소비하지 않는다', () => {
    let count = 0;
    const iter = [1, 2, 3].values();
    myIterFind(iter, (x) => { count++; return x === 1; });
    expect(count).toBe(1);
  });
});
