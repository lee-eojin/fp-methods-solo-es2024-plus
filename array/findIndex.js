// Array.prototype.findIndex
// 용도: 조건을 만족하는 첫 번째 요소의 "인덱스"를 반환한다.
// 핵심: 요소의 위치가 필요할 때 사용한다.
// 반환값: 찾은 인덱스 또는 -1
// ❌ 요소 자체가 필요하면 find를 써야 한다.
//
// [개념]
// "이 조건에 맞는 게 몇 번째에 있는지 알고 싶다."
// find와 같은 방식이지만, 요소 대신 위치(인덱스)를 반환한다.
//
// [실무 예시]
// 1. 배열 내 특정 항목의 위치를 찾아서 교체할 때
//    const idx = items.findIndex(i => i.id === targetId);
//    items[idx] = updatedItem;
//
// 2. 특정 조건의 항목 이전/이후 요소가 필요할 때
//    const errorIdx = steps.findIndex(s => s.hasError);
//    const prevStep = steps[errorIdx - 1];

export const myFindIndex = (array, callback) => {
  // [구현 가이드]
  // 1. for문으로 array를 순회한다
  // 2. 각 요소마다 callback을 호출한다 (인자: 현재 요소, 인덱스, 원본 배열)
  // 3. callback이 true를 반환하면 → 현재 인덱스(i)를 즉시 return한다
  // 4. 끝까지 못 찾으면 → -1을 return한다
};
