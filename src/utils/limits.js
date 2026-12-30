// 규칙이 바뀌면 이 숫자만 고치기 (단위: 분)
const EVENING = 18 * 60;             // 18시
const DAILY_LIMIT = 6 * 60;          // 하루 6시간 (18시 이전만)
const ROOM_DAYTIME_LIMIT = 3 * 60;   // 같은 방, 18시 이전 3시간
const ROOM_TOTAL_LIMIT = 4 * 60;     // 같은 방, 하루 전체 4시간

// '09:30'을 570처럼 분으로 바꾸기
function toMinutes(time) {
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
}

// 예약들의 전체 시간 더하기
function sumTotal(list) {
  return list.reduce((sum, r) => sum + toMinutes(r.end) - toMinutes(r.start), 0);
}

// 예약들의 18시 이전 시간만 더하기
function sumDaytime(list) {
  return list.reduce((sum, r) => {
    const start = Math.min(toMinutes(r.start), EVENING);
    const end = Math.min(toMinutes(r.end), EVENING);
    return sum + end - start;
  }, 0);
}

// 한도를 넘으면 이유를, 괜찮으면 null을 돌려주기
export function checkLimit(myReservations, newReservation) {
  const all = [...myReservations, newReservation];
  const sameRoom = all.filter((r) => r.roomId === newReservation.roomId);

  if (sumDaytime(all) > DAILY_LIMIT) return 'DAILY_LIMIT';
  if (sumDaytime(sameRoom) > ROOM_DAYTIME_LIMIT) return 'ROOM_LIMIT';
  if (sumTotal(sameRoom) > ROOM_TOTAL_LIMIT) return 'ROOM_LIMIT';
  return null;
}

// 확인용: 나중에 지우기
const morning = { roomId: 1, start: '09:00', end: '12:00' };
const afternoon = { roomId: 2, start: '13:00', end: '16:00' };
console.log('1', checkLimit([], morning));
console.log('2', checkLimit([], { roomId: 1, start: '09:00', end: '13:00' }));
console.log('3', checkLimit([morning], { roomId: 1, start: '19:00', end: '20:00' }));
console.log('4', checkLimit([morning], { roomId: 1, start: '19:00', end: '21:00' }));
console.log('5', checkLimit([morning, afternoon], { roomId: 3, start: '16:00', end: '17:00' }));
console.log('6', checkLimit([morning, afternoon], { roomId: 3, start: '18:00', end: '20:00' }));