import { myForEach } from '../forEach.js';

describe('Array.prototype.forEach 직접 구현', () => {
  test('각 요소에 대해 콜백을 실행한다', () => {
    const results = [];
    myForEach([1, 2, 3], (x) => results.push(x * 2));
    expect(results).toEqual([2, 4, 6]);
  });

  test('콜백에 요소, 인덱스, 원본 배열이 전달된다', () => {
    const results = [];
    myForEach(['a', 'b'], (el, idx, arr) => results.push(`${el}-${idx}-${arr.length}`));
    expect(results).toEqual(['a-0-2', 'b-1-2']);
  });

  test('반환값은 undefined이다', () => {
    const result = myForEach([1, 2], (x) => x * 2);
    expect(result).toBeUndefined();
  });

  test('빈 배열이면 콜백이 실행되지 않는다', () => {
    const results = [];
    myForEach([], (x) => results.push(x));
    expect(results).toEqual([]);
  });
});
