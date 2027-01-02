// 규칙이 바뀌면 이 숫자만 고치기 (단위: 분)
const LATE_LIMIT_MINUTES = 15;

// 시작하고 15분이 됐거나 지났으면 true, 아직 예약할 수 있으면 false
export function isTooLate(date, start, now = new Date()) {
  const startTime = new Date(`${date}T${start}:00`);
  const passedMinutes = (now - startTime) / 1000 / 60;
  return passedMinutes >= LATE_LIMIT_MINUTES;
}
