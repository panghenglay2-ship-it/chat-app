import { createContext, useContext, useState, useEffect } from "react";
import { db } from "../firebase";
import { ref, push, onValue, serverTimestamp } from "firebase/database";
import { useAuth } from "./AuthContext";

const ChatContext = createContext();

export function ChatProvider({ children }) {
  const { user } = useAuth();
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);

  // ✅ Generate unique chat room ID
  const getChatId = (uid1, uid2) => {
    return [uid1, uid2].sort().join("_");
  };

  // ✅ Load messages real-time
  useEffect(() => {
    if (!selectedUser || !user) return;

    const chatId = getChatId(user.uid, selectedUser.uid);
    const messagesRef = ref(db, `chats/${chatId}/messages`);

    const unsubscribe = onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const messagesList = Object.values(data);
        // Sort by timestamp
        messagesList.sort((a, b) => a.timestamp - b.timestamp);
        setMessages(messagesList);
      } else {
        setMessages([]);
      }
    });

    return unsubscribe; // cleanup
  }, [selectedUser, user]);

  // ✅ Send message
  const sendMessage = async (text) => {
    if (!text.trim() || !selectedUser || !user) return;

    const chatId = getChatId(user.uid, selectedUser.uid);
    const messagesRef = ref(db, `chats/${chatId}/messages`);

    await push(messagesRef, {
      text,
      senderId: user.uid,
      senderName: user.displayName,
      timestamp: serverTimestamp(),
    });
  };

  const selectUser = (user) => {
    setSelectedUser(user);
    setMessages([]);
  };

  return (
    <ChatContext.Provider value={{
      selectedUser,
      selectUser,
      messages,
      sendMessage,
    }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  return useContext(ChatContext);
}