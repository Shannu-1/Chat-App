import Brand from "./common/Brand";

export default function JoinScreen({ tempUsername, setTempUsername, joinChat, connected, darkMode, toggleTheme }) {
  return (
    <div className={`join-page ${darkMode ? "theme-dark" : "theme-light"}`}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <main className="join-card">
        <section className="join-story">
          <Brand light />
          <div className="story-copy">
            <p className="eyebrow">LIVE COMMUNITY</p>
            <h1>Where conversations<br />come alive.</h1>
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
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {darkMode ? "☀" : "◐"}
          </button>
          <div className="form-inner">
            <p className="eyebrow accent">WELCOME TO NEXORA</p>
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
                onChange={(event) => setTempUsername(event.target.value)}
                onKeyDown={(event) => event.key === "Enter" && joinChat()}
                autoFocus
                maxLength={24}
              />
            </div>
            <button className="join-button" type="button" onClick={joinChat} disabled={!tempUsername.trim()}>
              Enter Nexora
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
