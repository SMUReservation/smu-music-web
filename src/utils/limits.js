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

// 남은 한도 구하기 (단위: 분)
// myReservations: 같은 날짜의 내 예약 목록
export function getLeftLimits(myReservations, roomId) {
  const sameRoom = myReservations.filter((r) => r.roomId === roomId);

  return {
    daily: Math.max(0, DAILY_LIMIT - sumDaytime(myReservations)),
    roomDaytime: Math.max(0, ROOM_DAYTIME_LIMIT - sumDaytime(sameRoom)),
    roomTotal: Math.max(0, ROOM_TOTAL_LIMIT - sumTotal(sameRoom)),
  };
}

// 넘은 한도를 모두 목록으로 돌려주기 (괜찮으면 빈 목록 [])
// reason: 이유, limit: 원래 한도, left: 남은 한도
export function checkLimits(myReservations, newReservation) {
  const left = getLeftLimits(myReservations, newReservation.roomId);
  const daytime = sumDaytime([newReservation]);
  const total = sumTotal([newReservation]);

  const overLimits = [];
  if (daytime > left.daily) {
    overLimits.push({ reason: 'DAILY_LIMIT', limit: DAILY_LIMIT, left: left.daily });
  }
  if (daytime > left.roomDaytime) {
    overLimits.push({ reason: 'ROOM_DAYTIME_LIMIT', limit: ROOM_DAYTIME_LIMIT, left: left.roomDaytime });
  }
  if (total > left.roomTotal) {
    overLimits.push({ reason: 'ROOM_TOTAL_LIMIT', limit: ROOM_TOTAL_LIMIT, left: left.roomTotal });
  }
  return overLimits;
}
