import { useEffect, useRef, useState } from "react";

export default function MessageComposer({ message, setMessage, sendMessage, socket, username }) {
  const typingTimeout = useRef(null);
  const typingActive = useRef(false);
  const [showEmoji, setShowEmoji] = useState(false);

  useEffect(() => () => {
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
  }, []);

  const updateTyping = (value) => {
    setMessage(value);
    if (!username) return;

    if (value && !typingActive.current) {
      typingActive.current = true;
      socket.emit("typing_update", { isTyping: true });
    }

    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => {
      typingActive.current = false;
      socket.emit("typing_update", { isTyping: false });
    }, 900);

    if (!value && typingActive.current) {
      typingActive.current = false;
      socket.emit("typing_update", { isTyping: false });
    }
  };

  return (
    <footer className="composer-wrap">
      {showEmoji && (
        <div className="emoji-picker" role="menu">
          {["😀", "😂", "😍", "🥳", "👏", "👍", "❤️", "🔥", "✨", "🙌"].map((emoji) => (
            <button type="button" key={emoji} onClick={() => setMessage((value) => `${value}${emoji}`)}>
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
          onChange={(event) => updateTyping(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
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
  );
}
