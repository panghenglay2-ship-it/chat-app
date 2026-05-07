import { useState, useEffect, useRef } from "react";
import { useChat } from "../context/ChatContext";
import { useAuth } from "../context/AuthContext";

function ChatWindow() {
  const { selectedUser, messages, sendMessage } = useChat();
  const { user } = useAuth();
  const [text, setText] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(text);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      handleSend();
    }
  };

  const getAvatar = (name) => name?.charAt(0).toUpperCase();
  const getColor = (name) => {
    const colors = [
      "bg-red-500", "bg-blue-500", "bg-green-500",
      "bg-yellow-500", "bg-purple-500", "bg-pink-500",
    ];
    return colors[name?.charCodeAt(0) % colors.length];
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    return new Date(timestamp).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!selectedUser) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-gray-950">
        <div className="text-center">
          <p className="text-8xl mb-4">💬</p>
          <h2 className="text-white text-2xl font-bold">
            Welcome, {user?.displayName}!
          </h2>
          <p className="text-gray-500 mt-2">
            Select a user from the sidebar to start chatting
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-950">

      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center gap-3 shadow-sm">
        <div className="relative">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${getColor(selectedUser.displayName)}`}>
            {getAvatar(selectedUser.displayName)}
          </div>
          <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-gray-900 ${
            selectedUser.online ? "bg-green-500" : "bg-gray-600"
          }`} />
        </div>
        <div>
          <p className="text-white font-bold">{selectedUser.displayName}</p>
          <p className={`text-xs ${selectedUser.online ? "text-green-400" : "text-gray-500"}`}>
            {selectedUser.online ? "🟢 Online" : "⚫ Offline"}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full">
            <p className="text-5xl mb-3">👋</p>
            <p className="text-gray-600 text-sm">
              Say hello to {selectedUser.displayName}!
            </p>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isMe = msg.senderId === user.uid;
            return (
              <div
                key={index}
                className={`flex items-end gap-2 ${isMe ? "flex-row-reverse" : "flex-row"}`}
              >
                {!isMe && (
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${getColor(msg.senderName)}`}>
                    {getAvatar(msg.senderName)}
                  </div>
                )}

                <div className={`flex flex-col gap-1 max-w-xs lg:max-w-md ${isMe ? "items-end" : "items-start"}`}>
                  <div className={`px-4 py-2 rounded-2xl text-sm break-words ${
                    isMe
                      ? "bg-blue-600 text-white rounded-br-sm"
                      : "bg-gray-800 text-white rounded-bl-sm"
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-gray-600 text-xs px-1">
                    {formatTime(msg.timestamp)}
                  </span>
                </div>

              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="bg-gray-900 border-t border-gray-800 p-4">
        <div className="flex gap-3 items-center">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message ${selectedUser.displayName}...`}
            className="flex-1 bg-gray-800 text-white placeholder-gray-500 px-4 py-3 rounded-xl border border-gray-700 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <button
            onClick={handleSend}
            disabled={!text.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-5 py-3 rounded-xl transition-colors font-semibold"
          >
            ➤
          </button>
        </div>
        <p className="text-gray-600 text-xs mt-2 px-1">
          Press Enter to send
        </p>
      </div>

    </div>
  );
}

export default ChatWindow;