// Iterator.prototype.toArray (ES2025)
// 용도: 이터레이터의 남은 요소를 모두 소비하여 배열로 반환한다.
// 핵심: 게으른 이터레이터 체인의 마지막에서 결과를 배열로 받을 때 사용한다.
// 반환값: 배열
// 비교: [...iterator]와 같은 결과지만, 메서드 체이닝이 가능하다.
//
// [개념]
// "이터레이터 체인을 다 걸었으니, 이제 결과를 배열로 받고 싶다."
// 게으른 평가의 끝. 이 시점에서 실제로 모든 연산이 실행된다.
//
// [실무 예시]
// 1. 체이닝의 마무리
//    const result = items.values().filter(fn).map(fn).take(10).toArray();
//
// 2. Set/Map을 배열로
//    const arr = mySet.values().toArray();

export const myToArray = (iterator) => {
  // [구현 가이드]
  // 가장 간단한 방법: 스프레드 문법으로 배열에 담기
  //   return [...iterator];
  //
  // 또는 직접 구현:
  // 1. 빈 배열을 만든다
  // 2. for...of로 iterator를 순회한다
  // 3. 각 요소를 배열에 push한다
  // 4. 배열을 return한다
};
