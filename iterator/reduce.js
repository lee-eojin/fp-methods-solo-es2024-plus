// Iterator.prototype.reduce (ES2025)
// 용도: 이터레이터를 순회하며 하나의 값으로 누적한다.
// 핵심: Array.reduce와 동일한 역할이지만, 이터레이터를 소비한다.
// 반환값: 최종 누적값
// 주의: reduce는 게으르지 않다. 호출 즉시 이터레이터를 끝까지 소비한다.
//
// [개념]
// "이터레이터의 모든 값을 하나로 합치고 싶다."
// 게으른 체인(map, filter, take 등)의 끝에서 최종 결과를 만들 때 사용한다.
// toArray()가 배열로 모으는 거라면, reduce는 임의의 값으로 모으는 것.
//
// [실무 예시]
// 1. 게으른 체인의 마무리: 필터링 + 변환 후 합계
//    items.values().filter(valid).map(getPrice).reduce((sum, p) => sum + p, 0);
//
// 2. 문자열 합치기
//    words.values().take(5).reduce((s, w) => s + ' ' + w);

export const myIterReduce = (iterator, callback, initialValue) => {
  // [구현 가이드]
  // Array.reduce와 같은 로직이지만, for...of로 이터레이터를 순회한다:
  // 1. 누적값 변수를 initialValue로 시작한다
  //    - initialValue가 없으면 → iterator의 첫 번째 값을 꺼내서 초기값으로 사용
  // 2. for...of로 iterator를 순회한다
  // 3. 각 요소마다 callback(누적값, 현재 요소)를 호출하고 결과로 누적값을 업데이트
  // 4. 최종 누적값을 return한다
};
