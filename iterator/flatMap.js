// Iterator.prototype.flatMap (ES2025)
// 용도: 각 요소를 이터레이터로 변환하고 평탄화하는 새 이터레이터를 반환한다.
// 핵심: 하나의 요소가 여러 값으로 확장될 때 사용한다. 게으른 평가.
// 반환값: 새 이터레이터
//
// [개념]
// "각 요소를 펼쳐서 이어붙이고 싶은데, 게으르게 하고 싶다."
// Array.flatMap의 게으른 버전.
//
// [실무 예시]
// 1. 중첩 구조 순회: 각 폴더의 파일을 하나의 스트림으로
//    folders.values().flatMap(folder => folder.files.values());
//
// 2. 파싱: 각 줄을 단어로 분리하면서 순회
//    lines.values().flatMap(line => line.split(' ').values());

export const myIterFlatMap = function* (iterator, callback) {
  // [구현 가이드]
  // 1. for...of로 iterator를 순회한다
  // 2. 각 요소에 callback을 호출한다 (callback은 배열이나 이터레이터를 반환)
  // 3. callback의 반환값을 다시 for...of로 순회하면서 각 값을 yield한다
  //    (yield*를 쓰면 이터러블의 각 요소를 자동으로 하나씩 yield해준다)
};
