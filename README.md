# SMU Music Web

상명대 음악학부 연습실 예약 시스템의 프론트엔드입니다. 

## 기술 스택

- React
- Vite
- JavaScript
- ESLint

## 실행 방법

Node.js가 필요합니다. (v24에서 확인)

```bash
git clone https://github.com/SMUReservation/smu-music-web.git
cd smu-music-web
npm install
npm run dev
```

브라우저에서 http://localhost:5173 을 엽니다.

## API 연결

- 서버 요청 주소는 `/api`로 시작합니다. 예: `fetch('/api/rooms')`
- 개발할 때는 Vite가 `/api` 요청을 `http://localhost:8080`으로 전달합니다. (`vite.config.js`)
- 지금은 서버 대신 `src/api/rooms.js`의 가짜 데이터를 사용합니다.

## 진행 상황

- [x] 초기 세팅
- [x] 방 목록 가짜 데이터
- [ ] 방 목록 화면
- [ ] 시간표 및 예약 화면
- [ ] 백엔드 API 연결