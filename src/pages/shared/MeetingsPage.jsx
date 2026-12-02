import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { FiCalendar, FiVideo, FiClock, FiUser } from 'react-icons/fi';
import { formatDate } from '../../utils/formatters';

export default function MeetingsPage() {
  const { currentUser } = useAuth();
  const { meetings } = useAppData();

  const userMeetings = meetings.filter(
    (m) => m.organizerId === currentUser?.id || m.participantId === currentUser?.id
  );

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header */}
      <div className="pb-6 border-b border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-extrabold mb-2">
          <FiCalendar className="w-4 h-4" />
          <span>Scheduled Investment Discussions</span>
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight">
          Meetings Calendar ({userMeetings.length})
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Scheduled diligence calls and founder-investor term sheet syncs.
        </p>
      </div>

      {/* Meetings Stream */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {userMeetings.length === 0 ? (
          <div className="col-span-full glass-card rounded-3xl p-12 text-center text-xs text-slate-400 space-y-3">
            <FiCalendar className="w-10 h-10 text-slate-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">No Scheduled Meetings</h3>
            <p>You have no upcoming diligence meetings. Schedule a meeting directly from any direct message thread.</p>
          </div>
        ) : (
          userMeetings.map((mtg) => (
            <div key={mtg.id} className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {mtg.status}
                  </span>
                  <h3 className="text-base font-extrabold text-white mt-1">{mtg.title}</h3>
                  <span className="text-xs text-slate-400 block">{mtg.startupName}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  <FiCalendar className="w-4 h-4 text-emerald-400" />
                  <span className="text-slate-200 font-bold">{formatDate(mtg.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiClock className="w-4 h-4 text-teal-400" />
                  <span className="text-slate-200 font-bold">{mtg.time} ({mtg.duration})</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 bg-slate-900/40 p-3 rounded-xl border border-slate-800">
                <strong className="text-slate-400 block text-[10px] uppercase">Notes:</strong>
                {mtg.notes}
              </p>

              <a
                href={mtg.locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold shadow-md shadow-emerald-500/20 transition-all"
              >
                <FiVideo className="w-4 h-4" />
                <span>Join Video Call Room</span>
              </a>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
