// Array.prototype.some
// 용도: 하나라도 조건을 만족하는 요소가 있으면 true를 반환한다.
// 핵심: "하나라도 ~인가?"라는 질문에 대한 답. 조건을 만족하는 요소를 찾으면 즉시 순회를 멈춘다.
// 반환값: boolean
// ❌ 모든 요소가 조건을 만족하는지 확인하려면 every를 써야 한다.
//
// [개념]
// "이 중에 하나라도 해당하는 게 있어?"
// 하나만 찾으면 되니까, 찾는 즉시 true를 반환하고 멈춘다.
// 빈 배열에 대해서는 항상 false를 반환한다 (확인할 게 없으니까).
//
// [실무 예시]
// 1. 폼 유효성 검사: 에러가 하나라도 있으면 제출 막기
//    const hasError = fields.some(f => f.error !== null);
//
// 2. 권한 확인: 사용자가 필요한 권한 중 하나라도 가지고 있는지
//    const canAccess = requiredRoles.some(role => user.roles.includes(role));
//
// 3. 중복 확인: 이미 존재하는 값인지 체크
//    const isDuplicate = existingItems.some(item => item.name === newName);

export const mySome = (array, callback) => {
  // [구현 가이드]
  // 1. for문으로 array를 순회한다
  // 2. 각 요소마다 callback을 호출한다 (인자: 현재 요소, 인덱스, 원본 배열)
  // 3. callback이 true를 반환하면 → 즉시 true를 return한다 (하나 찾으면 끝)
  // 4. 끝까지 true가 없으면 → false를 return한다
};
