// Set.prototype.symmetricDifference (ES2025)
// 용도: 한쪽에만 존재하는 요소들의 대칭차집합을 반환한다. (A △ B)
// 핵심: 양쪽 모두에 있는 요소는 제외된다. union - intersection과 같다.
// 반환값: 새 Set
//
// [개념]
// "서로 다른 것만 뽑고 싶다. 공통된 건 빼고."
//
// [실무 예시]
// 1. 변경 감지: 이전 상태와 현재 상태에서 달라진 항목만 추출
//    const changed = previousIds.symmetricDifference(currentIds);
//
// 2. 차이점 하이라이트: 두 버전의 설정에서 다른 부분만 표시
//    const diffs = configV1Keys.symmetricDifference(configV2Keys);

export const mySymmetricDifference = (setA, setB) => {
  // [구현 가이드]
  // 이미 구현한 메서드를 활용할 수 있다:
  // 1. A에만 있는 것 = difference(A, B)
  // 2. B에만 있는 것 = difference(B, A)
  // 3. 둘을 합치면 = union(A에만 있는 것, B에만 있는 것)
  //
  // 또는 직접 구현:
  // 1. 결과를 담을 새 Set을 만든다
  // 2. setA를 순회 → setB에 없는 요소를 결과에 추가
  // 3. setB를 순회 → setA에 없는 요소를 결과에 추가
  // 4. 결과 Set을 return한다
};
