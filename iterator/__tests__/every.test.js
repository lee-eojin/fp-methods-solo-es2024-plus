import { myIterEvery } from '../every.js';

describe('Iterator.prototype.every 직접 구현', () => {
  test('모두 조건을 만족하면 true', () => {
    const iter = [2, 4, 6].values();
    expect(myIterEvery(iter, (x) => x % 2 === 0)).toBe(true);
  });

  test('하나라도 만족하지 않으면 false', () => {
    const iter = [2, 3, 6].values();
    expect(myIterEvery(iter, (x) => x % 2 === 0)).toBe(false);
  });

  test('조건을 만족하지 않으면 나머지는 소비하지 않는다', () => {
    let count = 0;
    const iter = [1, 2, 3].values();
    myIterEvery(iter, (x) => { count++; return x < 2; });
    expect(count).toBe(2);
  });
});
