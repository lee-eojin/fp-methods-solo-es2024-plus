// Array.prototype.reduce
// 용도: 배열을 순회하며 하나의 값으로 누적한다.
// 핵심: 합계, 객체 변환, 그룹핑 등 배열 → 단일 값 변환이 필요할 때 사용한다.
// 반환값: 최종 누적값
// ❌ 단순히 각 요소를 변환한 배열이 필요하면 map을 써야 한다.
//
// [개념]
// "이 배열을 하나의 값으로 합치고 싶다."
// 누적값(accumulator)을 들고 다니면서, 각 요소를 만날 때마다 업데이트한다.
// 초기값이 없으면 첫 번째 요소가 초기값이 되고, 두 번째 요소부터 순회한다.
// 가장 범용적인 메서드 — map, filter, find 등 대부분을 reduce로 구현할 수 있다.
//
// [실무 예시]
// 1. 합계 계산: 장바구니 총 가격
//    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
//
// 2. 배열 → 객체 변환: ID를 키로 하는 lookup 객체 만들기
//    const userMap = users.reduce((map, user) => ({ ...map, [user.id]: user }), {});
//
// 3. 빈도 카운팅: 각 값이 몇 번 나오는지
//    const counts = words.reduce((acc, word) => ({ ...acc, [word]: (acc[word] || 0) + 1 }), {});
//
// 4. 파이프라인: 함수들을 순서대로 적용
//    const result = fns.reduce((val, fn) => fn(val), initialInput);

export const myReduce = (array, callback, initialValue) => {
  // [구현 가이드]
  // 1. 누적값(accumulator) 변수를 만든다
  //    - initialValue가 있으면 → 그걸 초기값으로, 인덱스 0부터 순회
  //    - initialValue가 없으면 → array[0]을 초기값으로, 인덱스 1부터 순회
  // 2. for문으로 array를 순회한다
  // 3. 각 요소마다 callback(누적값, 현재 요소, 현재 인덱스, 원본 배열)을 호출한다
  // 4. callback의 반환값으로 누적값을 업데이트한다
  // 5. 순회가 끝나면 최종 누적값을 return한다
};
