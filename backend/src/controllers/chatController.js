const chatService = require("../services/chatService");
const { normalizeName, normalizeMessage } = require("../validation/chatValidation");

function joinChat(io, socket, payload, acknowledge) {
  const username = normalizeName(payload);

  if (!username) {
    acknowledge?.({ ok: false, error: "A display name is required." });
    return;
  }

  const previousUser = chatService.getUser(socket.id);
  if (previousUser) {
    io.emit("user_left", previousUser.username);
  }

  chatService.join(socket.id, username);
  socket.username = username;
  io.emit("user_joined", username);
  io.emit("presence_update", chatService.getUsers());
  acknowledge?.({ ok: true, user: { id: socket.id, username } });
}

function sendMessage(io, socket, payload, acknowledge) {
  const text = normalizeMessage(payload?.text);
  const username = normalizeName(payload?.user || socket.username);

  if (!socket.username) {
    acknowledge?.({ ok: false, error: "Join the chat before sending messages." });
    return;
  }

  if (!text) {
    acknowledge?.({ ok: false, error: "A message cannot be empty." });
    return;
  }

  const message = {
    id: `${socket.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    user: username,
    text,
    sentAt: new Date().toISOString(),
  };

  io.emit("receive_message", message);
  acknowledge?.({ ok: true, message });
}

function leaveChat(io, socket, payload, acknowledge) {
  const fallbackName = normalizeName(payload);
  const user = chatService.leave(socket.id);
  const username = user?.username || fallbackName || socket.username;

  if (socket.username) {
    io.emit("user_left", username);
    io.emit("presence_update", chatService.getUsers());
  }

  socket.username = undefined;
  acknowledge?.({ ok: true });
}

function setTyping(io, socket, payload) {
  if (!socket.username) return;
  io.emit("typing_update", {
    username: socket.username,
    isTyping: Boolean(payload?.isTyping),
  });
}

function disconnect(io, socket) {
  const user = chatService.leave(socket.id);
  if (user) {
    io.emit("user_left", user.username);
    io.emit("typing_update", { username: user.username, isTyping: false });
    io.emit("presence_update", chatService.getUsers());
  }
}

module.exports = {
  joinChat,
  sendMessage,
  leaveChat,
  setTyping,
  disconnect,
};
