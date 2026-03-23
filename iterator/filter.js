// Iterator.prototype.filter (ES2025)
// 용도: 조건을 만족하는 요소만 통과시키는 새 이터레이터를 반환한다.
// 핵심: Array.filter와 달리 게으른 평가. 배열을 만들지 않고 하나씩 걸러낸다.
// 반환값: 새 이터레이터
//
// [개념]
// "걸러내고 싶긴 한데, 전체를 다 확인할 필요는 없다."
// Array.filter는 전체를 순회해서 새 배열을 만들지만,
// Iterator.filter는 .next()로 하나씩 꺼낼 때 조건을 확인한다.
//
// [실무 예시]
// 1. 대량 로그에서 에러만 추출: 전체를 메모리에 올리지 않고 처리
//    logs.values().filter(log => log.level === 'error').take(10).toArray();
//
// 2. map과 조합: 변환 + 필터를 중간 배열 없이 처리
//    iter.filter(isValid).map(transform).toArray();

export const myIterFilter = function* (iterator, callback) {
  // [구현 가이드]
  // 1. for...of로 iterator를 순회한다
  // 2. 각 요소에 callback을 호출한다
  // 3. callback이 true를 반환하면 → yield한다 (내보낸다)
  //    callback이 false를 반환하면 → 건너뛴다 (yield하지 않는다)
};
