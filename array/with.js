// Array.prototype.with (ES2023)
// 용도: 원본을 변경하지 않고 특정 인덱스의 값을 교체한 "새 배열"을 반환한다.
// 핵심: arr[index] = value는 원본을 변경하지만, with()는 원본을 유지한다.
// 반환값: 해당 인덱스가 교체된 새 배열
//
// [개념]
// "딱 하나만 바꾸고 싶은데, 원본은 건드리면 안 된다."
// toSpliced(index, 1, value)와 같은 결과지만, 단일 교체에 더 직관적이다.
// 음수 인덱스도 지원한다 (-1은 마지막 요소).
//
// [실무 예시]
// 1. 상태 업데이트: React 등에서 배열 상태의 특정 항목만 변경
//    const newTodos = todos.with(index, { ...todos[index], done: true });
//
// 2. 점수 갱신: 특정 순번의 점수를 업데이트
//    const updated = scores.with(playerIndex, newScore);

export const myWith = (array, index, value) => {
  // [구현 가이드]
  // 1. 원본 배열의 복사본을 만든다
  // 2. 음수 인덱스를 처리한다 (음수면 array.length + index로 변환)
  // 3. 복사본의 해당 인덱스를 value로 교체한다
  // 4. 복사본을 return한다
};
