// 540처럼 분으로 된 값을 '09:00' 모양으로 바꾸기
function toTime(minutes) {
  const hour = String(Math.floor(minutes / 60)).padStart(2, '0');
  const minute = String(minutes % 60).padStart(2, '0');
  return `${hour}:${minute}`;
}

// 8시부터 22시까지 30분씩 나누기
export function createTimeSlots() {
  const slots = [];
  for (let m = 8 * 60; m < 22 * 60; m += 30) {
    slots.push({ start: toTime(m), end: toTime(m + 30) });
  }
  return slots;
}

