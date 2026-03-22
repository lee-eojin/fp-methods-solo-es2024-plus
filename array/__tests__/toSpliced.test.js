import { myToSpliced } from '../toSpliced.js';

describe('Array.prototype.toSpliced 직접 구현', () => {
  test('요소를 삭제한 새 배열을 반환한다', () => {
    expect(myToSpliced([1, 2, 3, 4], 1, 2)).toEqual([1, 4]);
  });

  test('요소를 추가한 새 배열을 반환한다', () => {
    expect(myToSpliced([1, 4], 1, 0, 2, 3)).toEqual([1, 2, 3, 4]);
  });

  test('요소를 교체한 새 배열을 반환한다', () => {
    expect(myToSpliced([1, 2, 3], 1, 1, 20)).toEqual([1, 20, 3]);
  });

  test('원본 배열을 변경하지 않는다', () => {
    const original = [1, 2, 3];
    myToSpliced(original, 0, 1);
    expect(original).toEqual([1, 2, 3]);
  });
});
