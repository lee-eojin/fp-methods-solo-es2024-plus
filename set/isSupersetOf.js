// Set.prototype.isSupersetOf (ES2025)
// 용도: B의 모든 요소가 A에 포함되어 있는지 확인한다. (A ⊇ B)
// 핵심: A가 B의 상위집합이면 true. isSubsetOf의 반대 방향이다.
// 반환값: boolean
//
// [개념]
// "A가 B를 완전히 포함하고 있어?"
// isSubsetOf를 뒤집은 것. a.isSupersetOf(b) === b.isSubsetOf(a)
//
// [실무 예시]
// 1. 사용자 권한이 요구 권한을 모두 포함하는지
//    const hasAccess = userPerms.isSupersetOf(requiredPerms);
//
// 2. 재고 확인: 보유 상품이 주문 상품을 모두 커버하는지
//    const canFulfill = inventory.isSupersetOf(orderItems);

export const myIsSupersetOf = (setA, setB) => {
  // TODO: 직접 구현해보세요
};
