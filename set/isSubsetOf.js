// Set.prototype.isSubsetOf (ES2025)
// 용도: A의 모든 요소가 B에 포함되어 있는지 확인한다. (A ⊆ B)
// 핵심: A가 B의 부분집합이면 true.
// 반환값: boolean
//
// [개념]
// "A가 B 안에 완전히 들어가 있어?"
//
// [실무 예시]
// 1. 권한 검사: 요청된 권한이 사용자가 가진 권한에 모두 포함되는지
//    const canProceed = requiredPerms.isSubsetOf(userPerms);
//
// 2. 필수 필드 확인: 제출된 필드가 필수 필드를 모두 포함하는지
//    const isComplete = requiredFields.isSubsetOf(submittedFields);

export const myIsSubsetOf = (setA, setB) => {
  // [구현 가이드]
  // 1. setA의 각 요소를 순회한다
  // 2. 하나라도 setB에 없으면 → 즉시 false를 return한다
  // 3. 전부 setB에 있으면 → true를 return한다
};
