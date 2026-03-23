// Iterator.prototype.drop (ES2025)
// 용도: 이터레이터에서 앞 n개를 건너뛰고 나머지를 반환하는 새 이터레이터를 반환한다.
// 핵심: take의 반대. 앞부분을 버리고 뒷부분만 필요할 때 사용한다.
// 반환값: 새 이터레이터
//
// [개념]
// "앞에 몇 개는 건너뛰고 나머지부터 보고 싶다."
// take와 조합하면 페이지네이션을 만들 수 있다.
//
// [실무 예시]
// 1. 헤더 건너뛰기: CSV 파서에서 첫 줄(헤더)을 건너뛰기
//    const dataRows = lines.values().drop(1);
//
// 2. 페이지네이션: drop + take 조합
//    const page3 = items.values().drop(20).take(10);

export const myDrop = function* (iterator, count) {
  // [구현 가이드]
  // 1. 카운터 변수를 0으로 시작한다
  // 2. for...of로 iterator를 순회한다
  // 3. 카운터가 count 미만이면 → 건너뛴다 (yield하지 않고 카운터만 증가)
  // 4. 카운터가 count 이상이면 → yield한다 (내보낸다)
};
