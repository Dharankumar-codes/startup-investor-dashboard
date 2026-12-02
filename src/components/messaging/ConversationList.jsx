import { FiSearch, FiUser } from 'react-icons/fi';
import { formatTimeAgo } from '../../utils/formatters';

export default function ConversationList({ 
  conversations, 
  activeConvId, 
  onSelectConv, 
  currentUserId,
  allUsers,
  searchQuery,
  setSearchQuery 
}) {
  return (
    <div className="w-full md:w-80 glass-card rounded-2xl p-4 border border-slate-800 flex flex-col h-[600px]">
      
      {/* Header */}
      <div className="pb-3 mb-3 border-b border-slate-800">
        <h3 className="text-sm font-extrabold text-white">Direct Messages</h3>
        <div className="relative mt-2">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl glass-input placeholder-slate-500 font-medium"
          />
        </div>
      </div>

      {/* Conversation Thread List */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {conversations.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-400">
            No active conversations. Start a chat by accepting an investment interest request!
          </div>
        ) : (
          conversations.map((c) => {
            const otherParticipantId = c.participants.find((p) => p !== currentUserId);
            const otherUser = allUsers.find((u) => u.id === otherParticipantId) || {
              name: "Venture Contact",
              avatar: "https://ui-avatars.com/api/?name=Contact&background=10b981&color=0f172a",
              title: "Member"
            };

            const unreadCount = c.unreadCount?.[currentUserId] || 0;
            const isSelected = c.id === activeConvId;

            return (
              <div
                key={c.id}
                onClick={() => onSelectConv(c.id)}
                className={`p-3 rounded-xl cursor-pointer transition-all duration-150 flex items-start gap-3 border ${
                  isSelected
                    ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-emerald-500/40'
                    : 'bg-slate-900/60 hover:bg-slate-800/80 border-slate-800/80'
                }`}
              >
                <img
                  src={otherUser.avatar}
                  alt={otherUser.name}
                  className="w-10 h-10 rounded-xl object-cover border border-slate-700 shrink-0 mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-extrabold text-white truncate">{otherUser.name}</h4>
                    <span className="text-[10px] text-slate-400 shrink-0">{formatTimeAgo(c.lastMessageTime)}</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-semibold block truncate mt-0.5">
                    {c.startupName}
                  </span>
                  <p className="text-[11px] text-slate-300 truncate mt-1 leading-tight">
                    {c.lastMessage}
                  </p>
                </div>
                {unreadCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 font-black text-[10px] flex items-center justify-center shrink-0">
                    {unreadCount}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
