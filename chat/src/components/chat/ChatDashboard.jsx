import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageComposer from "./MessageComposer";
import Sidebar from "./Sidebar";

export default function ChatDashboard(props) {
  return (
    <div className={`chat-page ${props.darkMode ? "theme-dark" : "theme-light"}`}>
      <main className="chat-shell">
        <Sidebar
          username={props.username}
          initials={props.initials}
          search={props.search}
          setSearch={props.setSearch}
          filteredPeople={props.filteredPeople}
          messages={props.messages}
          sidebarOpen={props.sidebarOpen}
          setSidebarOpen={props.setSidebarOpen}
          darkMode={props.darkMode}
          toggleTheme={props.toggleTheme}
        />
        <section className="chat-main">
          <ChatHeader
            connected={props.connected}
            setSidebarOpen={props.setSidebarOpen}
            setShowLeave={props.setShowLeave}
          />
          <MessageList
            messages={props.messages}
            username={props.username}
            initials={props.initials}
            chatEndRef={props.chatEndRef}
            typingUsers={props.typingUsers}
          />
          <MessageComposer
            message={props.message}
            setMessage={props.setMessage}
            sendMessage={props.sendMessage}
            socket={props.socket}
            username={props.username}
          />
        </section>
      </main>
    </div>
  );
}
