// Iterator.prototype.some (ES2025)
// 용도: 이터레이터에서 하나라도 조건을 만족하면 true를 반환한다.
// 핵심: 조건을 만족하는 요소를 찾으면 즉시 멈추고 나머지는 소비하지 않는다.
// 반환값: boolean
//
// [개념]
// "이 중에 하나라도 해당하는 게 있어?" — 이터레이터 버전.
// Array.some과 동일하지만, 이터레이터라서 앞에서 찾으면 뒤는 아예 건드리지 않는다.
//
// [실무 예시]
// 1. 대량 데이터에서 조건 확인: 전체를 배열로 만들지 않고 체크
//    const hasExpired = items.values().some(item => item.isExpired());

export const myIterSome = (iterator, callback) => {
  // [구현 가이드]
  // 1. for...of로 iterator를 순회한다
  // 2. 각 요소에 callback을 호출한다
  // 3. callback이 true를 반환하면 → 즉시 true를 return한다
  // 4. 끝까지 true가 없으면 → false를 return한다
};
