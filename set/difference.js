// Set.prototype.difference (ES2025)
// 용도: A에는 있지만 B에는 없는 요소들의 차집합을 반환한다. (A - B)
// 핵심: 순서가 중요하다. difference(A, B)와 difference(B, A)는 결과가 다르다.
// 반환값: 새 Set
//
// [개념]
// "A에서 B에 있는 것들을 빼고 싶다."
//
// [실무 예시]
// 1. 새로 추가된 항목: 이전 목록에는 없고 현재 목록에만 있는 것
//    const newItems = currentIds.difference(previousIds);
//
// 2. 미완료 항목: 전체 할 일에서 완료된 것을 빼기
//    const remaining = allTasks.difference(completedTasks);

export const myDifference = (setA, setB) => {
  // TODO: 직접 구현해보세요
};
