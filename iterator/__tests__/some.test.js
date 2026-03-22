import { myIterSome } from '../some.js';

describe('Iterator.prototype.some 직접 구현', () => {
  test('하나라도 조건을 만족하면 true', () => {
    const iter = [1, 2, 3].values();
    expect(myIterSome(iter, (x) => x > 2)).toBe(true);
  });

  test('모두 만족하지 않으면 false', () => {
    const iter = [1, 2, 3].values();
    expect(myIterSome(iter, (x) => x > 10)).toBe(false);
  });

  test('조건을 만족하면 나머지는 소비하지 않는다', () => {
    let count = 0;
    const iter = [1, 2, 3].values();
    myIterSome(iter, (x) => { count++; return x === 1; });
    expect(count).toBe(1);
  });
});
