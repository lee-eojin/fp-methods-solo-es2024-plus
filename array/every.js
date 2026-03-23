// Array.prototype.every
// 용도: 모든 요소가 조건을 만족하면 true를 반환한다.
// 핵심: "전부 ~인가?"라는 질문에 대한 답. 조건을 만족하지 않는 요소를 찾으면 즉시 순회를 멈춘다.
// 반환값: boolean
// ❌ 하나라도 만족하는지 확인하려면 some을 써야 한다.
//
// [개념]
// "전부 다 해당하는 거 맞아?"
// 하나라도 아니면 false. 전부 통과해야 true.
// 빈 배열에 대해서는 항상 true를 반환한다 (반례가 없으니까 — vacuous truth).
//
// [실무 예시]
// 1. 폼 유효성 검사: 모든 필드가 유효한지 확인
//    const isFormValid = fields.every(f => f.isValid);
//
// 2. 전체 완료 확인: 모든 작업이 끝났는지
//    const allDone = tasks.every(t => t.status === 'completed');
//
// 3. 타입 검증: 배열의 모든 요소가 숫자인지
//    const allNumbers = values.every(v => typeof v === 'number');

export const myEvery = (array, callback) => {
  // [구현 가이드]
  // 1. for문으로 array를 순회한다
  // 2. 각 요소마다 callback을 호출한다 (인자: 현재 요소, 인덱스, 원본 배열)
  // 3. callback이 false를 반환하면 → 즉시 false를 return한다 (하나라도 실패하면 끝)
  // 4. 끝까지 false가 없으면 → true를 return한다
};
