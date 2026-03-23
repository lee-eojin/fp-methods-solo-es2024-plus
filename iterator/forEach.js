// Iterator.prototype.forEach (ES2025)
// 용도: 이터레이터의 각 요소에 대해 부수효과를 실행한다.
// 핵심: Array.forEach와 동일하지만 이터레이터를 소비한다. 반환값 없음.
// 반환값: undefined
// 주의: 게으르지 않다. 호출 즉시 이터레이터를 끝까지 소비한다.
//
// [개념]
// "이터레이터의 각 요소를 가지고 뭔가를 하고 싶다. 결과를 모을 필요는 없다."
//
// [실무 예시]
// 1. 로깅: 이터레이터 체인의 결과를 하나씩 출력
//    items.values().filter(important).forEach(item => console.log(item));
//
// 2. DOM 업데이트: 이터레이터의 각 요소를 DOM에 추가
//    elements.values().forEach(el => container.appendChild(el));

export const myIterForEach = (iterator, callback) => {
  // [구현 가이드]
  // 1. for...of로 iterator를 순회한다
  // 2. 각 요소에 callback을 호출한다
  // 3. 아무것도 return하지 않는다
};
