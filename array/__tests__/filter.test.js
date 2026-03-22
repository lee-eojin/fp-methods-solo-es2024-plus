import { myFilter } from '../filter.js';

describe('Array.prototype.filter 직접 구현', () => {
  test('조건을 만족하는 요소만 반환한다', () => {
    expect(myFilter([1, 2, 3, 4, 5], (x) => x > 3)).toEqual([4, 5]);
  });

  test('조건을 만족하는 요소가 없으면 빈 배열을 반환한다', () => {
    expect(myFilter([1, 2, 3], (x) => x > 10)).toEqual([]);
  });

  test('원본 배열을 변경하지 않는다', () => {
    const original = [1, 2, 3];
    myFilter(original, (x) => x > 1);
    expect(original).toEqual([1, 2, 3]);
  });

  test('콜백에 요소, 인덱스, 원본 배열이 전달된다', () => {
    const result = myFilter([10, 20, 30], (el, idx) => idx >= 1);
    expect(result).toEqual([20, 30]);
  });
});
