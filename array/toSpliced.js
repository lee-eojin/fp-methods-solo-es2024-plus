// Array.prototype.toSpliced (ES2023)
// 용도: 원본을 변경하지 않고 요소를 추가/제거/교체한 "새 배열"을 반환한다.
// 핵심: splice()는 원본을 변경하지만, toSpliced()는 원본을 유지한다.
// 반환값: 변경된 새 배열
//
// [개념]
// "중간에 넣거나 빼고 싶은데, 원본은 건드리면 안 된다."
// splice의 불변 버전. 삽입, 삭제, 교체를 모두 할 수 있다.
//
// [실무 예시]
// 1. 목록에서 항목 삭제: 특정 인덱스의 아이템 제거
//    const updated = items.toSpliced(deleteIndex, 1);
//
// 2. 중간에 삽입: 특정 위치에 새 항목 추가
//    const updated = steps.toSpliced(2, 0, newStep);
//
// 3. 항목 교체: 특정 위치의 값을 새 값으로
//    const updated = list.toSpliced(targetIndex, 1, newItem);

export const myToSpliced = (array, start, deleteCount, ...items) => {
  // [구현 가이드]
  // 1. 원본 배열의 복사본을 만든다
  // 2. 복사본에 splice(start, deleteCount, ...items)를 호출한다
  // 3. 복사본을 return한다 (splice의 반환값이 아니라, 변경된 복사본을 반환해야 한다)
};
