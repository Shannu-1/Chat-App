import Brand from "../common/Brand";

export default function Sidebar({
  username,
  initials,
  search,
  setSearch,
  filteredPeople,
  messages,
  sidebarOpen,
  setSidebarOpen,
  darkMode,
  toggleTheme,
}) {
  return (
    <>
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-top">
          <Brand />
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
            onChange={(event) => setSearch(event.target.value)}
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
              <button className="person-row" type="button" key={person.id || person.name}>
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
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {darkMode ? "☀" : "◐"}
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          className="sidebar-scrim"
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
}
