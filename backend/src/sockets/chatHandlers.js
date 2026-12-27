const chatController = require("../controllers/chatController");

function registerChatHandlers(io, socket) {
  socket.on("join_chat", (payload, acknowledge) => {
    chatController.joinChat(io, socket, payload, acknowledge);
  });

  socket.on("send_message", (payload, acknowledge) => {
    chatController.sendMessage(io, socket, payload, acknowledge);
  });

  socket.on("leave_chat", (payload, acknowledge) => {
    chatController.leaveChat(io, socket, payload, acknowledge);
  });

  socket.on("typing_update", (payload) => {
    chatController.setTyping(io, socket, payload);
  });

  socket.on("disconnect", () => {
    chatController.disconnect(io, socket);
  });
}

module.exports = registerChatHandlers;
