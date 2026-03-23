// Iterator.prototype.every (ES2025)
// 용도: 이터레이터의 모든 요소가 조건을 만족하면 true를 반환한다.
// 핵심: 조건을 만족하지 않는 요소를 찾으면 즉시 멈추고 나머지는 소비하지 않는다.
// 반환값: boolean
//
// [개념]
// "전부 다 해당하는 거 맞아?" — 이터레이터 버전.
// 하나라도 아니면 즉시 false를 반환하고 멈춘다.
//
// [실무 예시]
// 1. 데이터 무결성 검사: 모든 레코드가 유효한지 확인
//    const allValid = records.values().every(r => r.isValid());

export const myIterEvery = (iterator, callback) => {
  // [구현 가이드]
  // 1. for...of로 iterator를 순회한다
  // 2. 각 요소에 callback을 호출한다
  // 3. callback이 false를 반환하면 → 즉시 false를 return한다
  // 4. 끝까지 false가 없으면 → true를 return한다
};
