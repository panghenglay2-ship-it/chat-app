import { useAuth } from "../context/AuthContext";
import { useChat } from "../context/ChatContext";

function Sidebar() {
  const { user, allUsers, logout } = useAuth();
  const { selectedUser, selectUser, messages } = useChat();

  const getAvatar = (name) => name?.charAt(0).toUpperCase();
  const getColor = (name) => {
    const colors = [
      "bg-red-500", "bg-blue-500", "bg-green-500",
      "bg-yellow-500", "bg-purple-500", "bg-pink-500",
    ];
    return colors[name?.charCodeAt(0) % colors.length];
  };

  // ✅ Get last message preview
  const getLastMessage = (uid) => {
    if (!messages || messages.length === 0) return "Click to chat";
    const last = messages[messages.length - 1];
    if (!last) return "Click to chat";
    return last.text.length > 25
      ? last.text.slice(0, 25) + "..."
      : last.text;
  };

  return (
    <div className="w-80 bg-gray-900 border-r border-gray-800 flex flex-col h-screen">

      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-white font-bold text-xl">💬 ChatApp</h1>
          <button
            onClick={logout}
            className="text-gray-400 hover:text-red-400 text-sm transition-colors bg-gray-800 px-3 py-1 rounded-lg"
          >
            Logout
          </button>
        </div>

        {/* Current User */}
        <div className="flex items-center gap-3 bg-gray-800 rounded-xl p-3">
          <div className="relative">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${getColor(user?.displayName)}`}>
              {getAvatar(user?.displayName)}
            </div>
            {/* Online dot */}
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-800" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm">{user?.displayName}</p>
            <p className="text-green-400 text-xs">● Online</p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="px-3 pt-3">
        <p className="text-gray-500 text-xs uppercase tracking-wider mb-3 px-1">
          Users ({allUsers.length})
        </p>
      </div>

      {/* Users List */}
      <div className="flex-1 overflow-y-auto px-3 pb-3">
        {allUsers.length === 0 ? (
          <div className="text-center mt-10">
            <p className="text-4xl mb-2">😴</p>
            <p className="text-gray-600 text-sm">No other users yet</p>
          </div>
        ) : (
          allUsers.map((u) => (
            <div
              key={u.uid}
              onClick={() => selectUser(u)}
              className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all mb-1 ${
                selectedUser?.uid === u.uid
                  ? "bg-blue-600"
                  : "hover:bg-gray-800"
              }`}
            >
              {/* Avatar + Online dot */}
              <div className="relative flex-shrink-0">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center text-white font-bold ${getColor(u.displayName)}`}>
                  {getAvatar(u.displayName)}
                </div>
                {/* Online/Offline dot */}
                <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 ${
                  selectedUser?.uid === u.uid
                    ? "border-blue-600"
                    : "border-gray-900"
                } ${u.online ? "bg-green-500" : "bg-gray-600"}`}
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center">
                  <p className="text-white font-semibold text-sm truncate">
                    {u.displayName}
                  </p>
                </div>
                <p className={`text-xs truncate ${
                  selectedUser?.uid === u.uid
                    ? "text-blue-200"
                    : "text-gray-500"
                }`}>
                  {u.online ? "🟢 Online" : "⚫ Offline"}
                </p>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default Sidebar;