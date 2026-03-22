// Object.groupBy (ES2024)
// 용도: 콜백이 반환하는 키를 기준으로 요소들을 그룹핑한 객체를 반환한다.
// 핵심: reduce로 그룹핑하던 패턴을 대체한다. 분류 기준이 명확할 때 사용한다.
// 반환값: { [key]: 요소[] } 형태의 객체
// ❌ 키가 객체여야 하면 Map.groupBy를 써야 한다.
//
// [개념]
// "이 배열을 기준에 따라 분류하고 싶다."
// 예전에는 reduce로 직접 그룹핑 로직을 짜야 했는데,
// groupBy는 "어떤 기준으로 나눌 건지"만 알려주면 된다.
//
// [실무 예시]
// 1. 카테고리별 분류: 상품을 카테고리별로 묶기
//    Object.groupBy(products, p => p.category);
//    // { '전자': [...], '의류': [...], '식품': [...] }
//
// 2. 상태별 분류: 작업을 상태별로 나누기
//    Object.groupBy(tasks, t => t.status);
//    // { 'todo': [...], 'doing': [...], 'done': [...] }
//
// 3. 점수 등급 분류:
//    Object.groupBy(students, s => s.score >= 90 ? 'A' : s.score >= 80 ? 'B' : 'C');

export const myGroupBy = (array, callback) => {
  // TODO: 직접 구현해보세요
};
