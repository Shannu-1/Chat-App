const users = new Map();

function join(socketId, username) {
  users.set(socketId, { id: socketId, username });
  return getUsers();
}

function leave(socketId) {
  const user = users.get(socketId);
  users.delete(socketId);
  return user;
}

function getUser(socketId) {
  return users.get(socketId);
}

function getUsers() {
  return [...users.values()].map(({ id, username }) => ({ id, username }));
}

module.exports = {
  join,
  leave,
  getUser,
  getUsers,
};
