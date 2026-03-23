// Set.prototype.intersection (ES2025)
// 용도: 두 Set의 교집합을 반환한다. (A ∩ B)
// 핵심: 양쪽 모두에 존재하는 요소만 포함하는 새 Set을 만든다.
// 반환값: 새 Set
//
// [개념]
// "두 그룹에 공통으로 있는 것만 뽑고 싶다."
//
// [실무 예시]
// 1. 공통 관심사: 두 사용자가 공통으로 좋아하는 장르
//    const common = user1Genres.intersection(user2Genres);
//
// 2. 로또 매칭: 내 번호와 당첨 번호의 일치 개수
//    const matched = myNumbers.intersection(winningNumbers);

export const myIntersection = (setA, setB) => {
  // [구현 가이드]
  // 1. 결과를 담을 새 Set을 만든다
  // 2. setA의 각 요소를 순회한다
  // 3. 해당 요소가 setB에도 있으면 (setB.has()) → 결과 Set에 추가한다
  // 4. 결과 Set을 return한다
};
