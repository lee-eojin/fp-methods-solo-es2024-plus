import { myReduce } from '../reduce.js';

describe('Array.prototype.reduce 직접 구현', () => {
  test('초기값이 있으면 초기값부터 누적한다', () => {
    expect(myReduce([1, 2, 3], (acc, cur) => acc + cur, 0)).toBe(6);
  });

  test('초기값이 없으면 첫 번째 요소가 초기값이 된다', () => {
    expect(myReduce([1, 2, 3], (acc, cur) => acc + cur)).toBe(6);
  });

  test('객체로 누적할 수 있다', () => {
    const result = myReduce(
      ['a', 'b', 'a', 'c', 'b', 'a'],
      (acc, cur) => ({ ...acc, [cur]: (acc[cur] || 0) + 1 }),
      {},
    );
    expect(result).toEqual({ a: 3, b: 2, c: 1 });
  });

  test('빈 배열에 초기값이 있으면 초기값을 반환한다', () => {
    expect(myReduce([], (acc, cur) => acc + cur, 10)).toBe(10);
  });
});
