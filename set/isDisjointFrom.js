// Set.prototype.isDisjointFrom (ES2025)
// 용도: 두 Set에 공통 요소가 하나도 없는지 확인한다. (A ∩ B = ∅)
// 핵심: 교집합이 비어있으면 true.
// 반환값: boolean
//
// [개념]
// "이 둘은 완전히 겹치지 않아?"
//
// [실무 예시]
// 1. 충돌 검사: 두 사용자의 예약 시간대가 겹치지 않는지
//    const noConflict = user1Slots.isDisjointFrom(user2Slots);
//
// 2. 역할 분리: 관리자 권한과 일반 권한이 완전히 분리되어 있는지
//    const separated = adminPerms.isDisjointFrom(guestPerms);

export const myIsDisjointFrom = (setA, setB) => {
  // [구현 가이드]
  // some의 반대 느낌이다:
  // 1. setA의 각 요소를 순회한다
  // 2. 하나라도 setB에 있으면 → 즉시 false를 return한다 (겹치는 게 있으니까)
  // 3. 끝까지 겹치는 게 없으면 → true를 return한다
};
