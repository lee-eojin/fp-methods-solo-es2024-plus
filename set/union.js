// Set.prototype.union (ES2025)
// 용도: 두 Set의 합집합을 반환한다. (A ∪ B)
// 핵심: 양쪽에 있는 모든 요소를 포함하는 새 Set을 만든다.
// 반환값: 새 Set
//
// [개념]
// "두 그룹을 합치고 싶다. 중복은 자동으로 제거된다."
//
// [실무 예시]
// 1. 태그 병합: 두 게시물의 태그를 합칠 때
//    const allTags = post1Tags.union(post2Tags);
//
// 2. 권한 병합: 여러 역할의 권한을 하나로
//    const allPermissions = adminPerms.union(editorPerms);

export const myUnion = (setA, setB) => {
  // [구현 가이드]
  // 1. setA의 모든 요소를 담은 새 Set을 만든다
  // 2. setB의 각 요소를 새 Set에 추가한다 (중복은 Set이 알아서 무시)
  // 3. 새 Set을 return한다
};
