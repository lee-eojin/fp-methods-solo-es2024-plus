// Iterator.prototype.find (ES2025)
// 용도: 이터레이터에서 조건을 만족하는 첫 번째 요소를 반환한다.
// 핵심: 찾으면 즉시 멈춘다. 나머지 요소는 소비하지 않는다.
// 반환값: 찾은 요소 또는 undefined
//
// [개념]
// "이 조건에 맞는 거 하나만 찾고 싶다." — 이터레이터 버전.
// Array.find와 동일하지만, 이터레이터에서 동작하므로
// 전체를 배열로 변환하지 않고도 검색할 수 있다.
//
// [실무 예시]
// 1. 게으른 체인에서 검색: 변환 + 필터 후 첫 번째 결과
//    const first = items.values().map(transform).find(isMatch);

export const myIterFind = (iterator, callback) => {
  // TODO: 직접 구현해보세요
};
