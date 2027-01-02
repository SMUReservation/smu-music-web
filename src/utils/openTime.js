// 규칙이 바뀌면 이 숫자만 고치기 (단위: 시)
const OPEN_HOUR = 22;

// 그 날짜의 예약이 열렸으면 true (전날 22시에 열림)
export function isOpen(date, now = new Date()) {
  const openTime = new Date(`${date}T00:00:00`);
  openTime.setDate(openTime.getDate() - 1);
  openTime.setHours(OPEN_HOUR);
  return now >= openTime;
}

