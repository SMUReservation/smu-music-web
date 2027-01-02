import { Link, useParams } from 'react-router'

export default function RoomPage() {
  const { roomId } = useParams()

  return (
    <div>
      <h1>{roomId}번 방 시간표</h1>
      < Link to="/">방 목록으로</Link>
    </div>
  )
}