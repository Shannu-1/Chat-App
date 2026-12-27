export default function ChatHeader({ connected, setSidebarOpen, setShowLeave }) {
  return (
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
  );
}
