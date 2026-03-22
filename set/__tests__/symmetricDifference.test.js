import { mySymmetricDifference } from '../symmetricDifference.js';

describe('Set.prototype.symmetricDifference 직접 구현', () => {
  test('한쪽에만 있는 요소들을 반환한다', () => {
    expect(mySymmetricDifference(new Set([1, 2, 3]), new Set([2, 3, 4]))).toEqual(new Set([1, 4]));
  });

  test('완전히 같으면 빈 Set을 반환한다', () => {
    expect(mySymmetricDifference(new Set([1, 2]), new Set([1, 2]))).toEqual(new Set());
  });

  test('공통 요소가 없으면 합집합과 같다', () => {
    expect(mySymmetricDifference(new Set([1, 2]), new Set([3, 4]))).toEqual(new Set([1, 2, 3, 4]));
  });
});
