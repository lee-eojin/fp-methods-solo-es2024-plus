import { myUnion } from '../union.js';

describe('Set.prototype.union 직접 구현', () => {
  test('두 Set의 합집합을 반환한다', () => {
    const a = new Set([1, 2, 3]);
    const b = new Set([3, 4, 5]);
    expect(myUnion(a, b)).toEqual(new Set([1, 2, 3, 4, 5]));
  });

  test('빈 Set과의 합집합은 원본과 같다', () => {
    const a = new Set([1, 2]);
    expect(myUnion(a, new Set())).toEqual(new Set([1, 2]));
  });

  test('원본 Set을 변경하지 않는다', () => {
    const a = new Set([1, 2]);
    const b = new Set([3]);
    myUnion(a, b);
    expect(a).toEqual(new Set([1, 2]));
  });
});
