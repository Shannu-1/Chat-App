const express = require("express");

const router = express.Router();

router.get("/health", (_request, response) => {
  response.json({
    status: "ok",
    service: "nexora-live-chat",
    uptime: process.uptime(),
  });
});

module.exports = router;
