// Array.prototype.toSorted (ES2023)
// 용도: 원본을 변경하지 않고 정렬된 "새 배열"을 반환한다.
// 핵심: sort()는 원본을 변경하지만, toSorted()는 원본을 유지한다.
// 반환값: 정렬된 새 배열
// ❌ 원본 변경이 괜찮다면 sort()를 쓸 수 있다. 하지만 불변성이 중요하면 toSorted()를 써야 한다.
//
// [개념]
// "정렬하고 싶은데, 원본은 건드리면 안 된다."
// 기존 sort()는 원본 배열 자체를 바꿔버려서, 의도치 않은 버그를 만들 수 있었다.
// toSorted()는 항상 새 배열을 반환하므로 안전하다.
//
// [실무 예시]
// 1. 정렬 옵션 UI: 사용자가 "가격순", "이름순"을 바꿀 때마다 원본 데이터는 유지
//    const sorted = products.toSorted((a, b) => a.price - b.price);
//
// 2. 랭킹 표시: 원본 순서는 유지하면서 점수순으로 보여주기
//    const ranked = players.toSorted((a, b) => b.score - a.score);

export const myToSorted = (array, compareFn) => {
  // [구현 가이드]
  // 1. 원본 배열의 복사본을 만든다 (예: [...array] 또는 array.slice())
  // 2. 복사본에 sort(compareFn)을 호출한다
  // 3. 정렬된 복사본을 return한다
  // 핵심: 원본을 건드리지 않는 것이 포인트
};
