import { myMap } from '../map.js';

describe('Array.prototype.map 직접 구현', () => {
  test('각 요소에 콜백을 적용한 새 배열을 반환한다', () => {
    expect(myMap([1, 2, 3], (x) => x * 2)).toEqual([2, 4, 6]);
  });

  test('콜백에 요소, 인덱스, 원본 배열이 전달된다', () => {
    const result = myMap(['a', 'b'], (el, idx, arr) => `${el}-${idx}-${arr.length}`);
    expect(result).toEqual(['a-0-2', 'b-1-2']);
  });

  test('원본 배열을 변경하지 않는다', () => {
    const original = [1, 2, 3];
    myMap(original, (x) => x * 2);
    expect(original).toEqual([1, 2, 3]);
  });

  test('빈 배열이면 빈 배열을 반환한다', () => {
    expect(myMap([], (x) => x)).toEqual([]);
  });
});
