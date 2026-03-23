// Iterator.prototype.map (ES2025)
// 용도: 이터레이터의 각 요소를 변환하는 새 이터레이터를 반환한다.
// 핵심: Array.map과 달리 게으른 평가. 값을 꺼낼 때 변환이 일어난다.
// 반환값: 새 이터레이터
// 비교: Array.map은 즉시 새 배열을 만들지만, Iterator.map은 소비할 때까지 실행되지 않는다.
//
// [개념]
// "변환하고 싶긴 한데, 지금 당장 다 할 필요는 없다."
// Array.map([1,2,3], fn)은 즉시 3번 실행하고 새 배열 [결과1, 결과2, 결과3]을 만든다.
// Iterator.map은 .next()를 호출할 때마다 하나씩 변환한다.
// 10만 개 데이터에서 처음 5개만 필요하면, 5개만 변환하고 멈출 수 있다.
//
// [실무 예시]
// 1. 대량 데이터 처리: 전체를 변환하지 않고 필요한 만큼만
//    bigData.values().map(transform).take(10).toArray();
//
// 2. 체이닝: 여러 변환을 연결해도 중간 배열을 만들지 않음
//    iter.map(parse).filter(validate).map(format).toArray();

export const myIterMap = function* (iterator, callback) {
  // [구현 가이드]
  // 1. for...of로 iterator를 순회한다
  // 2. 각 요소에 callback을 호출한다
  // 3. callback의 반환값을 yield한다
};
