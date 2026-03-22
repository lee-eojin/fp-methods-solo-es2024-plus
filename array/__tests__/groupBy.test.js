import { myGroupBy } from '../groupBy.js';

describe('Object.groupBy 직접 구현', () => {
  test('콜백의 반환값을 키로 그룹핑한다', () => {
    const result = myGroupBy([1, 2, 3, 4, 5], (x) => (x % 2 === 0 ? '짝수' : '홀수'));
    expect(result).toEqual({ 홀수: [1, 3, 5], 짝수: [2, 4] });
  });

  test('빈 배열이면 빈 객체를 반환한다', () => {
    expect(myGroupBy([], (x) => x)).toEqual({});
  });

  test('모든 요소가 같은 그룹이면 하나의 키에 모인다', () => {
    const result = myGroupBy([1, 2, 3], () => 'all');
    expect(result).toEqual({ all: [1, 2, 3] });
  });
});
