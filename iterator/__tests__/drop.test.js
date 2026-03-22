import { myDrop } from '../drop.js';

describe('Iterator.prototype.drop 직접 구현', () => {
  test('앞 n개를 건너뛰고 나머지를 반환한다', () => {
    const iter = [10, 20, 30, 40, 50].values();
    expect([...myDrop(iter, 2)]).toEqual([30, 40, 50]);
  });

  test('n이 요소 수보다 크면 빈 이터레이터를 반환한다', () => {
    const iter = [1, 2].values();
    expect([...myDrop(iter, 5)]).toEqual([]);
  });

  test('n이 0이면 전부 반환한다', () => {
    const iter = [1, 2, 3].values();
    expect([...myDrop(iter, 0)]).toEqual([1, 2, 3]);
  });
});
