const env = {
  port: Number.parseInt(process.env.PORT || "5001", 10),
  corsOrigins: (process.env.CORS_ORIGIN || "*")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
};

module.exports = env;
