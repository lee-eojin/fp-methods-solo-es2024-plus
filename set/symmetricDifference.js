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
  // TODO: 직접 구현해보세요
};
