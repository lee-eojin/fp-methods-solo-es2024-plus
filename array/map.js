// Array.prototype.map
// 용도: 각 요소를 변환하여 "새 배열"을 반환한다.
// 핵심: 원본 배열과 1:1 대응되는 새 배열이 필요할 때 사용한다.
// 반환값: 변환된 새 배열
// ❌ 반환값을 사용하지 않을 거면 map이 아니라 forEach를 써야 한다.
//
// [개념]
// "각 요소를 변환해서 새로운 배열을 만들고 싶다."
// 입력 3개 → 출력 3개. 항상 같은 길이의 배열이 나온다.
// 원본은 건드리지 않고, 변환된 결과를 새 배열로 받는다.
//
// [실무 예시]
// 1. API 응답 가공: 서버에서 받은 데이터를 화면에 맞는 형태로 변환
//    const names = users.map(user => user.name);
//
// 2. 컴포넌트 렌더링: 배열 데이터를 UI 요소로 변환
//    const items = products.map(p => `<li>${p.name}: ${p.price}원</li>`);
//
// 3. 숫자 변환: 문자열 배열을 숫자 배열로
//    const numbers = ['1', '2', '3'].map(Number);

export const myMap = (array, callback) => {
  // TODO: 직접 구현해보세요
};
