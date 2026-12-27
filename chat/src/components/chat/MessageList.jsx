export default function MessageList({ messages, username, initials, chatEndRef, typingUsers }) {
  return (
    <div className="messages" role="log" aria-live="polite">
      {messages.length === 0 ? (
        <div className="empty-state">
          <div className="empty-orbit"><span>#</span></div>
          <h3>Welcome to NEXORA Community</h3>
          <p>This is the beginning of the conversation.<br />Say hello to everyone.</p>
        </div>
      ) : (
        <>
          <div className="day-divider"><span>Today</span></div>
          {messages.map((item) =>
            item.system ? (
              <div className="system-message" key={item.id || `${item.text}-${item.time}`}>
                <span>{item.text}</span>
              </div>
            ) : (
              <div className={`message-row ${item.user === username ? "own" : ""}`} key={item.id || `${item.user}-${item.text}-${item.time}`}>
                {item.user !== username && <div className="message-avatar">{initials(item.user)}</div>}
                <div className="message-stack">
                  {item.user !== username && <span className="message-author">{item.user}</span>}
                  <div className="message-bubble">{item.text}</div>
                  <time>
                    {item.time
                      ? new Date(item.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                      : item.sentAt
                        ? new Date(item.sentAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                        : "Now"}
                  </time>
                </div>
              </div>
            )
          )}
        </>
      )}
      {typingUsers.length > 0 && (
        <div className="typing-indicator" aria-label={`${typingUsers.join(", ")} typing`}>
          <div className="typing-avatar">{initials(typingUsers[0])}</div>
          <div className="typing-dots"><span /><span /><span /></div>
        </div>
      )}
      <div ref={chatEndRef} />
    </div>
  );
}
