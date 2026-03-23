// Array.prototype.find
// 용도: 조건을 만족하는 "첫 번째 요소"를 반환한다.
// 핵심: 조건에 맞는 요소가 있는지 찾고, 그 요소 자체가 필요할 때 사용한다.
// 반환값: 찾은 요소 또는 undefined
// ❌ 요소가 아니라 인덱스가 필요하면 findIndex를 써야 한다.
// ❌ 조건을 만족하는 모든 요소가 필요하면 filter를 써야 한다.
//
// [개념]
// "이 조건에 맞는 거 하나만 찾고 싶다."
// 찾으면 즉시 멈춘다. 나머지는 볼 필요 없다.
// filter(...)[0]과 비슷하지만, find는 첫 번째를 찾으면 바로 멈추므로 더 효율적이다.
//
// [실무 예시]
// 1. ID로 특정 항목 찾기
//    const user = users.find(u => u.id === targetId);
//
// 2. 특정 상태의 첫 번째 항목 찾기
//    const firstError = validationResults.find(r => !r.isValid);
//
// 3. 설정값 찾기: 여러 설정 중 특정 키에 해당하는 값
//    const theme = settings.find(s => s.key === 'theme');

export const myFind = (array, callback) => {
  // [구현 가이드]
  // 1. for문으로 array를 순회한다
  // 2. 각 요소마다 callback을 호출한다 (인자: 현재 요소, 인덱스, 원본 배열)
  // 3. callback이 true를 반환하면 → 해당 요소를 즉시 return한다 (순회 중단)
  // 4. 끝까지 못 찾으면 → undefined를 return한다 (아무것도 return하지 않으면 자동으로 undefined)
};
