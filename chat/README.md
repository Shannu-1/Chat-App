# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# NEXORA — LIVE CHAT

Where Conversations Come Alive.

NEXORA is a real-time, database-free messaging experience built with React, Vite, Express, and Socket.IO.

## Features

- Real-time community messaging
- Live join and leave announcements
- Animated typing indicators
- Connection and reconnection status
- Community participant search
- Emoji composer
- Dark and light themes
- Responsive desktop and mobile navigation
- In-session message handling only

## Development

### Frontend

```bash
cd chat
npm install
cp .env.example .env
npm run dev
```

The frontend is available at `http://localhost:5173` by default.

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm start
```

The backend is available at `http://localhost:5001` by default. The health endpoint is `GET /health`.

## Environment

Frontend:

- `VITE_SOCKET_URL`: Socket.IO server URL

Backend:

- `PORT`: HTTP and Socket.IO server port
- `CORS_ORIGIN`: Comma-separated allowed frontend origins, or `*`

## Socket Events

Preserved client/server events:

- `join_chat`
- `leave_chat`
- `send_message`
- `receive_message`
- `user_joined`
- `user_left`

Additional foundation events:

- `typing_update`
- `presence_update`

All data is held in memory. No database or persistent authentication is used.
