import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import ConversationList from '../../components/messaging/ConversationList';
import ChatWindow from '../../components/messaging/ChatWindow';
import Modal from '../../components/common/Modal';
import Toast from '../../components/common/Toast';
import { FiMessageSquare, FiCalendar } from 'react-icons/fi';

export default function MessagesPage() {
  const { currentUser } = useAuth();
  const { conversations, messages, sendMessage, scheduleMeeting } = useAppData();

  const [activeConvId, setActiveConvId] = useState(conversations[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [targetParticipant, setTargetParticipant] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  // Meeting modal form state
  const [mtgTitle, setMtgTitle] = useState('Series A Diligence & Financial Audit');
  const [mtgDate, setMtgDate] = useState('2026-08-15');
  const [mtgTime, setMtgTime] = useState('14:00');
  const [mtgNotes, setMtgNotes] = useState('');

  const activeConv = conversations.find((c) => c.id === activeConvId);

  const handleOpenScheduleModal = (participant, startupName) => {
    setTargetParticipant(participant);
    setMtgTitle(`${startupName} Investor Diligence Call`);
    setShowMeetingModal(true);
  };

  const handleConfirmSchedule = (e) => {
    e.preventDefault();
    if (!targetParticipant) return;

    scheduleMeeting({
      title: mtgTitle,
      participantId: targetParticipant.id,
      participantName: targetParticipant.name,
      participantRole: targetParticipant.role,
      participantAvatar: targetParticipant.avatar,
      startupName: activeConv?.startupName || "Venture Opportunity",
      date: mtgDate,
      time: mtgTime,
      notes: mtgNotes
    });

    setShowMeetingModal(false);
    setToastMsg(`Meeting scheduled with ${targetParticipant.name} for ${mtgDate} at ${mtgTime}!`);
  };

  return (
    <div className="space-y-6 pb-16">
      <Toast message={toastMsg} onClose={() => setToastMsg('')} />

      {/* Header */}
      <div className="pb-4 border-b border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-extrabold mb-2">
          <FiMessageSquare className="w-4 h-4" />
          <span>Real-Time Communications Workspace</span>
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight">
          Direct Messages
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Confidential messaging channel connecting venture investors and startup founders.
        </p>
      </div>

      {/* Messaging Layout */}
      <div className="flex flex-col md:flex-row gap-6">
        <ConversationList
          conversations={conversations}
          activeConvId={activeConvId}
          onSelectConv={setActiveConvId}
          currentUserId={currentUser?.id}
          allUsers={[]}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <ChatWindow
          conversation={activeConv}
          messages={messages}
          currentUserId={currentUser?.id}
          allUsers={[]}
          onSendMessage={sendMessage}
          onScheduleMeeting={handleOpenScheduleModal}
        />
      </div>

      {/* Schedule Meeting Modal */}
      <Modal isOpen={showMeetingModal} onClose={() => setShowMeetingModal(false)} title="Schedule Investment Meeting">
        <form onSubmit={handleConfirmSchedule} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-400 uppercase mb-1">Meeting Title</label>
            <input
              type="text"
              required
              value={mtgTitle}
              onChange={(e) => setMtgTitle(e.target.value)}
              className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Date</label>
              <input
                type="date"
                required
                value={mtgDate}
                onChange={(e) => setMtgDate(e.target.value)}
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Time</label>
              <input
                type="time"
                required
                value={mtgTime}
                onChange={(e) => setMtgTime(e.target.value)}
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-400 uppercase mb-1">Agenda / Meeting Notes</label>
            <textarea
              rows={3}
              value={mtgNotes}
              onChange={(e) => setMtgNotes(e.target.value)}
              placeholder="Specify diligence topics, ARR metrics, or term sheet clauses..."
              className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowMeetingModal(false)}
              className="px-4 py-2.5 rounded-xl bg-slate-900 text-slate-300 font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold shadow-lg shadow-emerald-500/20"
            >
              <FiCalendar className="w-4 h-4" />
              <span>Confirm Schedule</span>
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
}
