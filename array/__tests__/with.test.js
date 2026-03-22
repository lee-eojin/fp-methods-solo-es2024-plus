import { myWith } from '../with.js';

describe('Array.prototype.with 직접 구현', () => {
  test('특정 인덱스의 값을 교체한 새 배열을 반환한다', () => {
    expect(myWith([1, 2, 3], 1, 20)).toEqual([1, 20, 3]);
  });

  test('음수 인덱스를 지원한다', () => {
    expect(myWith([1, 2, 3], -1, 30)).toEqual([1, 2, 30]);
  });

  test('원본 배열을 변경하지 않는다', () => {
    const original = [1, 2, 3];
    myWith(original, 0, 10);
    expect(original).toEqual([1, 2, 3]);
  });
});
