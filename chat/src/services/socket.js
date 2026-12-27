import { io } from "socket.io-client";

const socketUrl = import.meta.env.VITE_SOCKET_URL || "https://chat-app-duoj.onrender.com";

export const socket = io(socketUrl, {
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 500,
  reconnectionDelayMax: 5000,
  timeout: 10000,
});
