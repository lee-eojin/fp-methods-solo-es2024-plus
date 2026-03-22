import { myIterForEach } from '../forEach.js';

describe('Iterator.prototype.forEach 직접 구현', () => {
  test('각 요소에 대해 콜백을 실행한다', () => {
    const results = [];
    const iter = [1, 2, 3].values();
    myIterForEach(iter, (x) => results.push(x * 2));
    expect(results).toEqual([2, 4, 6]);
  });

  test('반환값은 undefined이다', () => {
    const iter = [1, 2].values();
    expect(myIterForEach(iter, (x) => x)).toBeUndefined();
  });
});
