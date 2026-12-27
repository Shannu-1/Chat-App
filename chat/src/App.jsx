import React, { useEffect, useMemo, useRef, useState } from "react";
import { io } from "socket.io-client";
import "./App.css";

const socket = io("https://chat-app-duoj.onrender.com");

function App() {
  const [username, setUsername] = useState("");
  const [tempUsername, setTempUsername] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [joined, setJoined] = useState(false);
  const [connected, setConnected] = useState(socket.connected);
  const [search, setSearch] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const [showLeave, setShowLeave] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("relay-theme") !== "light");
  const chatEndRef = useRef(null);

  useEffect(() => {
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, { ...data, id: crypto.randomUUID?.() || Date.now(), time: new Date() }]);
    });

    socket.on("user_joined", (data) => {
      setMessages((prev) => [...prev, { id: crypto.randomUUID?.() || Date.now(), system: true, text: `${data} joined the chat` }]);
    });

    socket.on("user_left", (data) => {
      setMessages((prev) => [...prev, { id: crypto.randomUUID?.() || Date.now(), system: true, text: `${data} left the chat` }]);
    });

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("receive_message");
      socket.off("user_joined");
      socket.off("user_left");
    };
  }, [username]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    localStorage.setItem("relay-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const people = useMemo(() => {
    const unique = new Map();
    messages.forEach((item) => {
      if (item.user && item.user !== username) unique.set(item.user, item);
    });
    return [...unique.entries()].map(([name, item]) => ({ name, last: item.text }));
  }, [messages, username]);

  const filteredPeople = people.filter((person) =>
    person.name.toLowerCase().includes(search.toLowerCase())
  );

  const joinChat = () => {
    const cleanName = tempUsername.trim();
    if (!cleanName) return;
    setUsername(cleanName);
    setJoined(true);
    socket.emit("join_chat", cleanName);
  };

  const sendMessage = () => {
    const cleanMessage = message.trim();
    if (!cleanMessage || !username) return;
    const data = { user: username, text: cleanMessage };
    socket.emit("send_message", data);
    setMessage("");
    setShowEmoji(false);
  };

  const leaveChat = () => {
    socket.emit("leave_chat", username);
    setJoined(false);
    setUsername("");
    setMessages([]);
    setShowLeave(false);
  };

  const initials = (name) =>
    name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  if (!joined) {
    return (
      <div className={`join-page ${darkMode ? "theme-dark" : "theme-light"}`}>
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <main className="join-card">
          <section className="join-story">
            <div className="brand brand-light">
              <div className="brand-mark" aria-hidden="true">
                <span />
                <span />
              </div>
              <span>Relay</span>
            </div>
            <div className="story-copy">
              <p className="eyebrow">TEAM SPACE</p>
              <h1>Good conversations<br />start here.</h1>
              <p>Drop into the community room and connect with everyone in real time.</p>
            </div>
            <div className="story-people" aria-label="Community preview">
              <div className="preview-avatar avatar-coral">A</div>
              <div className="preview-avatar avatar-blue">M</div>
              <div className="preview-avatar avatar-gold">S</div>
              <span>Live community</span>
            </div>
          </section>

          <section className="join-form">
            <button
              className="theme-toggle"
              type="button"
              onClick={() => setDarkMode((value) => !value)}
              aria-label="Toggle theme"
            >
              {darkMode ? "☀" : "◐"}
            </button>
            <div className="form-inner">
              <p className="eyebrow accent">WELCOME BACK</p>
              <h2>Join the room</h2>
              <p className="form-subtitle">Choose a display name to get started.</p>
              <label htmlFor="username">Display name</label>
              <div className="join-input-wrap">
                <span className="input-icon">@</span>
                <input
                  id="username"
                  className="join-input"
                  placeholder="Your name"
                  value={tempUsername}
                  onChange={(e) => setTempUsername(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && joinChat()}
                  autoFocus
                  maxLength={24}
                />
              </div>
              <button className="join-button" type="button" onClick={joinChat} disabled={!tempUsername.trim()}>
                Enter community
                <span aria-hidden="true">→</span>
              </button>
              <div className={`connection-pill ${connected ? "online" : "offline"}`}>
                <span />
                {connected ? "Connected to live server" : "Connecting to server"}
              </div>
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className={`chat-page ${darkMode ? "theme-dark" : "theme-light"}`}>
      <main className="chat-shell">
        <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
          <div className="sidebar-top">
            <div className="brand">
              <div className="brand-mark" aria-hidden="true">
                <span />
                <span />
              </div>
              <span>Relay</span>
            </div>
            <button
              className="icon-button sidebar-close"
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
            >
              ×
            </button>
          </div>

          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search people"
            />
          </label>

          <div className="conversation-label">
            <span>CONVERSATIONS</span>
            <button type="button" aria-label="Conversation options">•••</button>
          </div>

          <button className="conversation active" type="button" onClick={() => setSidebarOpen(false)}>
            <div className="conversation-icon">#</div>
            <div className="conversation-copy">
              <strong>Community</strong>
              <span>{messages.length ? `${messages.length} messages` : "Welcome to the room"}</span>
            </div>
            <span className="live-dot" title="Live" />
          </button>

          {filteredPeople.length > 0 && (
            <div className="people-list">
              {filteredPeople.map((person) => (
                <button className="person-row" type="button" key={person.name}>
                  <div className="mini-avatar">{initials(person.name)}</div>
                  <div>
                    <strong>{person.name}</strong>
                    <span>{person.last}</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          <div className="profile-card">
            <div className="profile-avatar">{initials(username)}</div>
            <div className="profile-copy">
              <strong>{username}</strong>
              <span><i /> Online</span>
            </div>
            <button
              className="theme-toggle small"
              type="button"
              onClick={() => setDarkMode((value) => !value)}
              aria-label="Toggle theme"
            >
              {darkMode ? "☀" : "◐"}
            </button>
          </div>
        </aside>

        {sidebarOpen && <button className="sidebar-scrim" type="button" aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} />}

        <section className="chat-main">
          <header className="chat-header">
            <button className="icon-button menu-button" type="button" onClick={() => setSidebarOpen(true)} aria-label="Open sidebar">
              ☰
            </button>
            <div className="room-avatar">#</div>
            <div className="room-heading">
              <h2>Community</h2>
              <p><span /> {connected ? "Live conversation" : "Reconnecting"}</p>
            </div>
            <div className="header-actions">
              <button className="icon-button" type="button" aria-label="Search messages" onClick={() => setSidebarOpen(true)}>⌕</button>
              <button className="icon-button" type="button" aria-label="Leave chat" onClick={() => setShowLeave(true)}>⋯</button>
            </div>
          </header>

          <div className="messages" role="log" aria-live="polite">
            {messages.length === 0 ? (
              <div className="empty-state">
                <div className="empty-orbit">
                  <span>#</span>
                </div>
                <h3>Welcome to Community</h3>
                <p>This is the beginning of the conversation.<br />Say hello to everyone.</p>
              </div>
            ) : (
              <>
                <div className="day-divider"><span>Today</span></div>
                {messages.map((item) =>
                  item.system ? (
                    <div className="system-message" key={item.id}>
                      <span>{item.text}</span>
                    </div>
                  ) : (
                    <div className={`message-row ${item.user === username ? "own" : ""}`} key={item.id}>
                      {item.user !== username && <div className="message-avatar">{initials(item.user)}</div>}
                      <div className="message-stack">
                        {item.user !== username && <span className="message-author">{item.user}</span>}
                        <div className="message-bubble">{item.text}</div>
                        <time>
                          {item.time
                            ? new Date(item.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                            : "Now"}
                        </time>
                      </div>
                    </div>
                  )
                )}
              </>
            )}
            <div ref={chatEndRef} />
          </div>

          <footer className="composer-wrap">
            {showEmoji && (
              <div className="emoji-picker" role="menu">
                {["😀", "😂", "😍", "🥳", "👏", "👍", "❤️", "🔥", "✨", "🙌"].map((emoji) => (
                  <button
                    type="button"
                    key={emoji}
                    onClick={() => setMessage((value) => `${value}${emoji}`)}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
            <div className="composer">
              <button
                className={`composer-action ${showEmoji ? "active" : ""}`}
                type="button"
                onClick={() => setShowEmoji((value) => !value)}
                aria-label="Choose emoji"
              >
                ☺
              </button>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Message Community"
                rows="1"
              />
              <button
                className="send-button"
                type="button"
                onClick={sendMessage}
                disabled={!message.trim()}
                aria-label="Send message"
              >
                <span>➤</span>
              </button>
            </div>
          </footer>
        </section>
      </main>

      {showLeave && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setShowLeave(false)}>
          <div className="leave-modal" role="dialog" aria-modal="true" aria-labelledby="leave-title" onMouseDown={(e) => e.stopPropagation()}>
            <div className="modal-icon">↗</div>
            <h2 id="leave-title">Leave Community?</h2>
            <p>You’ll disconnect from the live conversation.</p>
            <div className="modal-actions">
              <button type="button" onClick={() => setShowLeave(false)}>Stay here</button>
              <button className="danger" type="button" onClick={leaveChat}>Leave chat</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
