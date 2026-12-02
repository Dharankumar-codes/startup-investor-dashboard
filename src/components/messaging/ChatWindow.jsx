import { useState, useRef, useEffect } from 'react';
import { FiSend, FiCalendar, FiUser, FiBriefcase } from 'react-icons/fi';
import { formatTimeAgo } from '../../utils/formatters';

export default function ChatWindow({ 
  conversation, 
  messages, 
  currentUserId, 
  allUsers, 
  onSendMessage, 
  onScheduleMeeting 
}) {
  const [text, setText] = useState('');
  const messagesEndRef = useRef(null);

  const otherParticipantId = conversation?.participants.find((p) => p !== currentUserId);
  const otherUser = allUsers.find((u) => u.id === otherParticipantId) || {
    name: "Venture Contact",
    avatar: "https://ui-avatars.com/api/?name=Contact&background=10b981&color=0f172a",
    title: "Member",
    role: "USER"
  };

  const activeMessages = messages.filter((m) => m.conversationId === conversation?.id);

  // Auto scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim() || !conversation) return;
    onSendMessage(conversation.id, text);
    setText('');
  };

  if (!conversation) {
    return (
      <div className="flex-1 glass-card rounded-2xl p-12 text-center border border-slate-800 flex flex-col items-center justify-center h-[600px] text-slate-400">
        <FiUser className="w-12 h-12 text-slate-600 mb-3" />
        <h3 className="text-base font-extrabold text-white">Select a Conversation</h3>
        <p className="text-xs text-slate-400 max-w-sm mt-1">
          Pick an active investor or founder chat thread from the list to start messaging.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 glass-card rounded-2xl border border-slate-800 flex flex-col h-[600px]">
      
      {/* Chat Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={otherUser.avatar}
            alt={otherUser.name}
            className="w-10 h-10 rounded-xl object-cover border border-slate-700"
          />
          <div>
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              {otherUser.name}
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {otherUser.role}
              </span>
            </h3>
            <span className="text-xs text-slate-400 block">{conversation.startupName} • {otherUser.title || "Venture Contact"}</span>
          </div>
        </div>

        <button
          onClick={() => onScheduleMeeting(otherUser, conversation.startupName)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-slate-800 text-xs font-bold transition-colors"
        >
          <FiCalendar className="w-4 h-4" />
          <span className="hidden sm:inline">Schedule Meeting</span>
        </button>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeMessages.length === 0 ? (
          <div className="text-center text-xs text-slate-500 py-12">
            No messages yet. Send a message to initiate discussion.
          </div>
        ) : (
          activeMessages.map((m) => {
            const isMe = m.senderId === currentUserId;
            return (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[80%] ${isMe ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <img
                  src={m.senderAvatar || (isMe ? "https://ui-avatars.com/api/?name=Me" : otherUser.avatar)}
                  alt={m.senderName}
                  className="w-8 h-8 rounded-lg object-cover border border-slate-700 shrink-0 mt-1"
                />
                <div>
                  <div
                    className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                      isMe
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-semibold shadow-md shadow-emerald-500/10 rounded-tr-none'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className={`text-[10px] text-slate-500 block mt-1 ${isMe ? 'text-right' : 'text-left'}`}>
                    {formatTimeAgo(m.createdAt)}
                  </span>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input Footer */}
      <form onSubmit={handleSend} className="p-3 border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`Message ${otherUser.name}...`}
          className="flex-1 px-4 py-2.5 rounded-xl glass-input text-xs font-medium text-white placeholder-slate-500"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="p-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition-all shadow-md shadow-emerald-500/20 disabled:opacity-50"
        >
          <FiSend className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
}
