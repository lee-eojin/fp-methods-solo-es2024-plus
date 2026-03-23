// Array.prototype.filter
// 용도: 조건을 만족하는 요소만 골라서 "새 배열"을 반환한다.
// 핵심: 요소를 변환하지 않고, 조건에 따라 포함/제외만 결정한다.
// 반환값: 조건을 통과한 요소들의 새 배열 (없으면 빈 배열)
// ❌ 조건에 맞는 "첫 번째 요소 하나"만 필요하면 find를 써야 한다.
//
// [개념]
// "조건에 맞는 것만 골라내고 싶다."
// 요소 자체를 바꾸지 않는다. 포함할지 말지만 결정한다.
// 입력 5개 → 출력 0~5개. 길이가 줄어들 수 있다.
//
// [실무 예시]
// 1. 검색/필터링: 사용자가 선택한 조건에 맞는 상품만 표시
//    const cheap = products.filter(p => p.price < 10000);
//
// 2. 유효한 데이터만 추출: 비어있거나 잘못된 값 제거
//    const valid = inputs.filter(v => v !== null && v !== '');
//
// 3. 권한 필터링: 현재 사용자가 볼 수 있는 메뉴만 표시
//    const menus = allMenus.filter(m => m.roles.includes(currentRole));

export const myFilter = (array, callback) => {
  // [구현 가이드]
  // 1. 결과를 담을 빈 배열을 만든다
  // 2. for문으로 array를 순회한다
  // 3. 각 요소마다 callback을 호출한다 (인자: 현재 요소, 인덱스, 원본 배열)
  // 4. callback이 true를 반환하면 → 결과 배열에 해당 요소를 넣는다
  //    callback이 false를 반환하면 → 넣지 않는다
  // 5. 결과 배열을 return한다
};
