// Array.prototype.toReversed (ES2023)
// 용도: 원본을 변경하지 않고 순서가 뒤집힌 "새 배열"을 반환한다.
// 핵심: reverse()는 원본을 변경하지만, toReversed()는 원본을 유지한다.
// 반환값: 뒤집힌 새 배열
//
// [개념]
// "뒤집고 싶은데, 원본은 건드리면 안 된다."
// toSorted와 같은 맥락. 불변성을 지키면서 순서를 뒤집는다.
//
// [실무 예시]
// 1. 최신순/오래된순 토글: 같은 데이터를 방향만 바꿔서 표시
//    const reversed = messages.toReversed();
//
// 2. 스택 시각화: 쌓인 순서를 뒤집어서 보여줄 때
//    const display = history.toReversed();

export const myToReversed = (array) => {
  // [구현 가이드]
  // 1. 원본 배열의 복사본을 만든다
  // 2. 복사본에 reverse()를 호출한다
  // 3. 뒤집힌 복사본을 return한다
};
