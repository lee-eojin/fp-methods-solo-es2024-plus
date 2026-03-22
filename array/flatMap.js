// Array.prototype.flatMap
// 용도: 각 요소를 변환한 결과가 배열일 때, 1단계 평탄화하여 새 배열을 반환한다.
// 핵심: map + flat(1)과 동일. 하나의 요소가 여러 개로 확장되거나, 조건에 따라 제거될 때 유용하다.
// 반환값: 평탄화된 새 배열
// ❌ 단순 1:1 변환이면 map으로 충분하다.
//
// [개념]
// "각 요소가 여러 개로 늘어나거나, 조건에 따라 사라질 수 있다."
// map은 항상 1:1이지만, flatMap은 1:N 또는 1:0이 가능하다.
// 빈 배열 []을 반환하면 해당 요소가 결과에서 사라진다 (filter 효과).
// 배열 [a, b]를 반환하면 하나가 둘로 확장된다.
//
// [실무 예시]
// 1. 중첩 배열 풀기: 각 사용자의 주문 목록을 하나의 배열로
//    const allOrders = users.flatMap(user => user.orders);
//
// 2. map + filter 동시에: 변환하면서 조건에 안 맞는 건 제거
//    const validNames = inputs.flatMap(v => v.trim() ? [v.trim()] : []);
//
// 3. 텍스트 분리: 문장들을 단어 배열로
//    const words = sentences.flatMap(s => s.split(' '));

export const myFlatMap = (array, callback) => {
  // TODO: 직접 구현해보세요
};
