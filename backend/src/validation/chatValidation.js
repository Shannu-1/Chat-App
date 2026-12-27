const MAX_NAME_LENGTH = 24;
const MAX_MESSAGE_LENGTH = 2000;

function normalizeName(value) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ").slice(0, MAX_NAME_LENGTH) : "";
}

function normalizeMessage(value) {
  return typeof value === "string" ? value.trim().replace(/\r\n/g, "\n").slice(0, MAX_MESSAGE_LENGTH) : "";
}

module.exports = {
  MAX_NAME_LENGTH,
  MAX_MESSAGE_LENGTH,
  normalizeName,
  normalizeMessage,
};
