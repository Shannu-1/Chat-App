const { Server } = require("socket.io");
const registerChatHandlers = require("./chatHandlers");

function createSocketServer(httpServer, corsOrigins) {
  const io = new Server(httpServer, {
    cors: {
      origin: corsOrigins.includes("*") ? "*" : corsOrigins,
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    registerChatHandlers(io, socket);
  });

  return io;
}

module.exports = createSocketServer;
