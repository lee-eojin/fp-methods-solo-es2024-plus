// Iterator.prototype.take (ES2025)
// 용도: 이터레이터에서 앞에서 n개만 가져오는 새 이터레이터를 반환한다.
// 핵심: 게으른 평가(lazy). 필요한 만큼만 소비한다. 무한 이터레이터에서도 안전하다.
// 반환값: 새 이터레이터
// ❌ 배열에서 앞 n개가 필요하면 slice(0, n)으로 충분하다.
//
// [개념]
// "앞에서 몇 개만 가져오고 나머지는 무시하고 싶다."
// 배열의 slice와 비슷하지만, 이터레이터는 무한할 수 있으므로
// take 없이는 무한 이터레이터를 안전하게 사용할 수 없다.
//
// [실무 예시]
// 1. 페이지네이션: 이터레이터에서 한 페이지 분량만 가져오기
//    const page = iter.drop(pageSize * pageNum).take(pageSize);
//
// 2. 미리보기: 전체 데이터 중 처음 5개만 표시
//    const preview = allItems.values().take(5).toArray();
//
// 3. 무한 시퀀스: 피보나치 수열에서 처음 10개만
//    fibonacci().take(10).toArray();

export const myTake = function* (iterator, count) {
  // TODO: 직접 구현해보세요
};
