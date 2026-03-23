// Array.prototype.forEach
// 용도: 각 요소에 대해 부수효과(side effect)를 실행한다.
// 핵심: 반환값이 없다(undefined). 로그 출력, DOM 조작 등 부수효과가 목적일 때 사용한다.
// 반환값: undefined
// ❌ 새 배열이 필요하면 forEach가 아니라 map을 써야 한다.
//
// [개념]
// "각 요소를 가지고 무언가를 하고 싶은데, 그 결과를 모을 필요는 없다."
// forEach는 배열을 순회하면서 각 요소에 대해 동작을 실행하지만,
// 그 동작의 결과를 수집하지 않는다. 결과가 필요하면 map을 써야 한다.
//
// [실무 예시]
// 1. DOM 조작: 선택한 요소들에 클래스를 추가할 때
//    document.querySelectorAll('.item').forEach(el => el.classList.add('active'));
//
// 2. 로그 출력: 디버깅용으로 배열 내용을 확인할 때
//    users.forEach(user => console.log(user.name));
//
// 3. 외부 상태 변경: 각 요소를 외부 Map/Set에 등록할 때
//    items.forEach(item => cache.set(item.id, item));

export const myForEach = (array, callback) => {
  // [구현 가이드]
  // 1. for문으로 array를 처음부터 끝까지 순회한다
  // 2. 각 요소마다 callback을 호출한다
  //    - callback에는 3개의 인자를 넘겨야 한다: (현재 요소, 현재 인덱스, 원본 배열)
  // 3. 아무것도 return하지 않는다 (반환값은 undefined)
};
