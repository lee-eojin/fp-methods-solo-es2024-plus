import { myIterReduce } from '../reduce.js';

describe('Iterator.prototype.reduce 직접 구현', () => {
  test('이터레이터를 하나의 값으로 누적한다', () => {
    const iter = [1, 2, 3].values();
    expect(myIterReduce(iter, (acc, cur) => acc + cur, 0)).toBe(6);
  });

  test('초기값 없이도 동작한다', () => {
    const iter = [1, 2, 3].values();
    expect(myIterReduce(iter, (acc, cur) => acc + cur)).toBe(6);
  });
});
