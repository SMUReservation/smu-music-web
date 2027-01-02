// 같은 시간에 다른 방을 이미 예약했으면 true
// myReservations: 같은 날짜의 내 예약 목록
export function hasSameTime(myReservations, newReservation) {
  return myReservations.some(
    (r) =>
      r.roomId !== newReservation.roomId &&
      r.start < newReservation.end &&
      newReservation.start < r.end
  );
}

