// 예약할 수 없는 이유별로 보여 줄 문구 (기획 명세서 기준)
// 왼쪽 이름은 임시
export const ERROR_MESSAGES = {
  ALREADY_RESERVED: '방금 다른 학생이 이 시간을 예약했어요. 다른 시간이나 방을 골라 주세요.',
  TOO_LATE: '이 시간대는 예약이 마감됐어요. 다른 시간을 골라 주세요.',
  NOT_OPEN: '내일 예약은 오늘 22시부터 할 수 있어요.',
};

// 90을 '1시간 30분'처럼 바꾸기
function toTimeText(minutes) {
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  if (hour === 0) return `${minute}분`;
  if (minute === 0) return `${hour}시간`;
  return `${hour}시간 ${minute}분`;
}

// 한도 하나를 넘었을 때의 문구
// 넣는 값: checkLimits()가 돌려준 목록에서 하나
export function getLimitMessage({ reason, limit, left }) {
  const limitText = toTimeText(limit);
  const leftText = `남은 한도는 ${toTimeText(left)}이에요.`;

  if (reason === 'DAILY_LIMIT') return `18시 이전 개인 한도는 하루 ${limitText}이에요. ${leftText}`;
  if (reason === 'ROOM_DAYTIME_LIMIT') return `이 방은 18시 이전에 하루 ${limitText}까지 쓸 수 있어요. ${leftText}`;
  return `이 방은 하루 총 ${limitText}까지 예약할 수 있어요. ${leftText}`;
}

const LIMIT_NAMES = {
  DAILY_LIMIT: '18시 이전 개인 한도',
  ROOM_DAYTIME_LIMIT: '이 방의 18시 이전 한도',
  ROOM_TOTAL_LIMIT: '이 방의 하루 전체 한도',
};

// 한도를 두 개 이상 넘었을 때 맨 위에 보여 줄 문구
// 남은 한도는 아래에 getLimitMessage()로 하나씩 보여 주기
export function getManyLimitsMessage(overLimits) {
  const names = overLimits.map((o) => LIMIT_NAMES[o.reason]).join('와 ');
  return `${names}를 모두 넘었어요.`;
}

// 내 예약과 시간이 겹칠 때의 문구
// roomNumber: 이미 예약한 방 번호 (예: 'UB301')
export function getSameTimeMessage(reservation, roomNumber) {
  return `${reservation.start}~${reservation.end}에 ${roomNumber}방을 이미 예약했어요. 다른 시간을 골라 주세요.`;
}

// 예약 제한 기간일 때의 문구
// endTime: 제한이 풀리는 시각 (예: '2027-01-12T14:15:00'), 모르면 비워 두기
export function getPenaltyMessage(endTime) {
  const message = '입실 미인증으로 예약이 제한됐어요.';
  if (!endTime) return message;

  const end = new Date(endTime);
  const hour = String(end.getHours()).padStart(2, '0');
  const minute = String(end.getMinutes()).padStart(2, '0');
  return `${message} ${end.getMonth() + 1}월 ${end.getDate()}일 ${hour}:${minute}부터 예약할 수 있어요.`;
}
