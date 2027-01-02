// 예약 실패 이유별로 보여 줄 문구
// 왼쪽 이름은 임시
export const ERROR_MESSAGES = {
  ALREADY_RESERVED: '다른 사람이 먼저 예약했어요. 다른 시간을 골라 주세요.',
  DAILY_LIMIT: '18시 이전에는 하루 6시간까지만 예약할 수 있어요.',
  ROOM_LIMIT: '같은 방은 18시 이전 3시간, 하루 4시간까지만 예약할 수 있어요.',
  SAME_TIME: '같은 시간에 이미 다른 방을 예약했어요.',
  PENALTY: '지금은 패널티 기간이라 예약할 수 없어요.',
};