import { BrowserRouter, Route, Routes } from 'react-router'
import RoomListPage from './pages/RoomListPage.jsx'
import RoomPage from './pages/RoomPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoomListPage />} />
        <Route path="/rooms/:roomId" element={<RoomPage />} />
      </Routes>
    </BrowserRouter>
  )
}