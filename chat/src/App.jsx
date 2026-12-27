import { useEffect, useMemo, useRef, useState } from "react";
import JoinScreen from "./components/JoinScreen";
import ChatDashboard from "./components/chat/ChatDashboard";
import Modal from "./components/common/Modal";
import Toast from "./components/common/Toast";
import { useTheme } from "./features/theme/useTheme";
import { socket } from "./services/socket";
import "./App.css";

function createLocalId() {
  return crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`;
}

function App() {
  const [username, setUsername] = useState("");
  const [tempUsername, setTempUsername] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [joined, setJoined] = useState(false);
  const [connected, setConnected] = useState(socket.connected);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLeave, setShowLeave] = useState(false);
  const [typingUsers, setTypingUsers] = useState([]);
  const [toast, setToast] = useState(null);
  const [darkMode, toggleTheme] = useTheme();
  const chatEndRef = useRef(null);

  const showToast = (messageText, type = "info") => {
    setToast({ message: messageText, type });
  };

  useEffect(() => {
    const onConnect = () => {
      setConnected(true);
      if (username) {
        socket.emit("join_chat", username, (reply) => {
          if (!reply?.ok) showToast(reply?.error || "Unable to rejoin Nexora.", "error");
        });
      }
    };
    const onDisconnect = () => setConnected(false);
    const onReceiveMessage = (data) => {
      setMessages((previous) => [
        ...previous,
        {
          ...data,
          id: data.id || createLocalId(),
          time: data.sentAt ? new Date(data.sentAt) : new Date(),
        },
      ]);
    };
    const onUserJoined = (data) => {
      setMessages((previous) => [
        ...previous,
        { id: createLocalId(), system: true, text: `${data} joined the chat` },
      ]);
    };
    const onUserLeft = (data) => {
      setMessages((previous) => [
        ...previous,
        { id: createLocalId(), system: true, text: `${data} left the chat` },
      ]);
    };
    const onTypingUpdate = (data) => {
      if (!data?.username || data.username === username) return;
      setTypingUsers((previous) => {
        if (data.isTyping) return previous.includes(data.username) ? previous : [...previous, data.username];
        return previous.filter((name) => name !== data.username);
      });
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("receive_message", onReceiveMessage);
    socket.on("user_joined", onUserJoined);
    socket.on("user_left", onUserLeft);
    socket.on("typing_update", onTypingUpdate);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("receive_message", onReceiveMessage);
      socket.off("user_joined", onUserJoined);
      socket.off("user_left", onUserLeft);
      socket.off("typing_update", onTypingUpdate);
    };
  }, [username]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typingUsers]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timeout);
  }, [toast]);

  const people = useMemo(() => {
    const unique = new Map();
    messages.forEach((item) => {
      if (item.user && item.user !== username) {
        unique.set(item.user, { id: item.user, name: item.user, last: item.text });
      }
    });
    return [...unique.values()];
  }, [messages, username]);

  const filteredPeople = people.filter((person) =>
    person.name.toLowerCase().includes(search.toLowerCase())
  );

  const joinChat = () => {
    const cleanName = tempUsername.trim();
    if (!cleanName) {
      showToast("Enter a display name to join.", "error");
      return;
    }
    if (!socket.connected) {
      showToast("Wait for the live connection before joining.", "error");
      return;
    }

    socket.emit("join_chat", cleanName, (reply) => {
      if (!reply?.ok) {
        showToast(reply?.error || "Unable to join Nexora.", "error");
        return;
      }
      setUsername(reply.user?.username || cleanName);
      setConnected(true);
      setJoined(true);
    });
  };

  const sendMessage = () => {
    const cleanMessage = message.trim();
    if (!cleanMessage || !username) return;
    if (!socket.connected) {
      showToast("You’re offline. Reconnecting to Nexora.", "error");
      return;
    }

    socket.emit("send_message", { user: username, text: cleanMessage }, (reply) => {
      if (!reply?.ok) {
        showToast(reply?.error || "Message could not be sent.", "error");
        return;
      }
      setMessage("");
    });
  };

  const leaveChat = () => {
    socket.emit("leave_chat", username, () => {
      socket.emit("typing_update", { isTyping: false });
      setJoined(false);
      setUsername("");
      setTempUsername("");
      setMessage("");
      setMessages([]);
      setTypingUsers([]);
      setShowLeave(false);
    });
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
      <>
        <JoinScreen
          tempUsername={tempUsername}
          setTempUsername={setTempUsername}
          joinChat={joinChat}
          connected={connected}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
        />
        <Toast toast={toast} />
      </>
    );
  }

  return (
    <>
      <ChatDashboard
        username={username}
        initials={initials}
        search={search}
        setSearch={setSearch}
        filteredPeople={filteredPeople}
        messages={messages}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        setShowLeave={setShowLeave}
        darkMode={darkMode}
        toggleTheme={toggleTheme}
        connected={connected}
        chatEndRef={chatEndRef}
        typingUsers={typingUsers}
        message={message}
        setMessage={setMessage}
        sendMessage={sendMessage}
        socket={socket}
      />
      <Modal
        open={showLeave}
        title="Leave Nexora Community?"
        description="You’ll disconnect from the live conversation."
        confirmLabel="Leave chat"
        cancelLabel="Stay here"
        onCancel={() => setShowLeave(false)}
        onConfirm={leaveChat}
      />
      <Toast toast={toast} />
    </>
  );
}

export default App;
