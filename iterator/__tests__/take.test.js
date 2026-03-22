import { myTake } from '../take.js';

describe('Iterator.prototype.take 직접 구현', () => {
  test('앞에서 n개만 가져온다', () => {
    const iter = [10, 20, 30, 40, 50].values();
    expect([...myTake(iter, 3)]).toEqual([10, 20, 30]);
  });

  test('n이 요소 수보다 크면 전부 반환한다', () => {
    const iter = [1, 2].values();
    expect([...myTake(iter, 5)]).toEqual([1, 2]);
  });

  test('n이 0이면 빈 이터레이터를 반환한다', () => {
    const iter = [1, 2, 3].values();
    expect([...myTake(iter, 0)]).toEqual([]);
  });
});
