import { X, Search, Loader2 } from "lucide-react";
import { useState } from "react";

export default function OnlineUsers({
  onClose,
  isLoading = false,
  // مصفوفة المستخدمين (يمكنك ترك هذه البيانات التجريبية لحين ربط الباك إند)
  users = [
    { id: 1, name: "Rahma Ahmed", role: "Team Lead" },
    { id: 2, name: "Omar Khaled", role: "Frontend Developer" },
    { id: 3, name: "Sara Mohamed", role: "UI/UX Designer" },
    { id: 4, name: "Ali Hassan", role: "Backend Developer" },
    { id: 5, name: "Mona Zaki", role: "CS Specialist" },
    { id: 6, name: "Karim Salah", role: "DevOps Engineer" },
  ],
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-2xl relative cursor-default"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">
              Online Users ({filteredUsers.length})
            </h3>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onClose) onClose();
            }}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative my-4">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-border bg-background pl-9 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Users List */}
        <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
          {isLoading ? (
            <div className="flex items-center justify-center py-8 text-gray-400 gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span className="text-sm">Loading online users...</span>
            </div>
          ) : filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <div
                key={user.id || user._id}
                className="flex items-center justify-between rounded-lg p-2.5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-9 w-9 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-semibold text-xs">
                        {user.name?.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-card" />
                  </div>
                  <div className="text-left rtl:text-left min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      {user.name}
                    </p>
                    <p className="text-xs text-gray-400">{user.role}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-sm text-gray-400 py-4">
              No users found
            </p>
          )}
        </div>
      </div>
    </div>
  );
}