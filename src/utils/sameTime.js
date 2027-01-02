// 새 예약과 시간이 겹치는 내 예약을 찾아서 돌려주기 (없으면 undefined)
// myReservations: 같은 날짜의 내 예약 목록
export function findSameTime(myReservations, newReservation) {
  return myReservations.find(
    (r) => r.start < newReservation.end && newReservation.start < r.end
  );
}
