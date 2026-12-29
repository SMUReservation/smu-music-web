const mockRooms = [
  { id: 1, number: 'UB301', name: '레슨실17', building: '문화예술관', floor: '지하 3층', status: 'AVAILABLE' },
  { id: 2, number: 'UB403', name: '레슨실6', building: '문화예술관', floor: '지하 4층', status: 'AVAILABLE' },
  { id: 3, number: 'UB409', name: '합창실', building: '문화예술관', floor: '지하 4층', status: 'CLOSED' },
  { id: 4, number: 'M013', name: null, building: '월해관', floor: '지하 1층', status: 'AVAILABLE' },
  { id: 5, number: 'M014', name: null, building: '월해관', floor: '지하 1층', status: 'AVAILABLE' },
];

export async function getRooms() {
  // 서버가 준비되면 아래 return 줄을 지우고 이 두 줄을 쓰기
  // const res = await fetch('/api/rooms');
  // return res.json();
  return mockRooms;
}