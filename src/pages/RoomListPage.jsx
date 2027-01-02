import { Link } from 'react-router'

export default function RoomListPage() {
  return (
    <div>
      <h1>방 목록</h1>
      < Link to="/rooms/1">1번 방 시간표 보기</Link>
    </div>
  )
}