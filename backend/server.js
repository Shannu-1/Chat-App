const express = require("express");
const http = require("http");
const cors = require("cors");
const env = require("./src/config/env");
const healthRoutes = require("./src/routes/healthRoutes");
const createSocketServer = require("./src/sockets/socketServer");

const app = express();
app.disable("x-powered-by");
app.use(cors({
  origin: env.corsOrigins.includes("*") ? "*" : env.corsOrigins,
}));
app.use(express.json({ limit: "100kb" }));
app.use(healthRoutes);

const server = http.createServer(app);
createSocketServer(server, env.corsOrigins);

server.listen(env.port, () => {
  console.log(`Nexora Live Chat backend listening on port ${env.port}`);
});

function shutdown(signal) {
  console.log(`${signal} received; shutting down gracefully`);
  server.close(() => process.exit(0));
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
