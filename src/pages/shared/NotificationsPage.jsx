import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { FiBell, FiCheck, FiArrowRight } from 'react-icons/fi';
import { formatTimeAgo } from '../../utils/formatters';

export default function NotificationsPage() {
  const { currentUser } = useAuth();
  const { notifications, markNotificationsAsRead } = useAppData();

  const userNotifs = notifications.filter((n) => n.recipientId === currentUser?.id);

  return (
    <div className="space-y-8 pb-16 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-extrabold mb-2">
            <FiBell className="w-4 h-4" />
            <span>Platform Alerts</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">
            Notifications ({userNotifs.length})
          </h1>
        </div>

        <button
          onClick={markNotificationsAsRead}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-slate-800 text-xs font-bold transition-colors"
        >
          <FiCheck className="w-4 h-4" />
          <span>Mark All Read</span>
        </button>
      </div>

      {/* Stream */}
      <div className="space-y-3">
        {userNotifs.length === 0 ? (
          <div className="glass-card rounded-3xl p-12 text-center text-xs text-slate-400 space-y-3">
            <FiBell className="w-10 h-10 text-slate-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">No Notifications</h3>
            <p>You have no recent notification alerts.</p>
          </div>
        ) : (
          userNotifs.map((n) => (
            <Link
              key={n.id}
              to={n.link || '#'}
              className={`block p-4 rounded-2xl border transition-all duration-150 ${
                n.read
                  ? 'glass-card border-slate-800'
                  : 'bg-slate-900 border-emerald-500/30 shadow-md shadow-emerald-500/5'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-white">{n.title}</span>
                <span className="text-[10px] text-slate-500">{formatTimeAgo(n.createdAt)}</span>
              </div>
              <p className="text-xs text-slate-300 mt-1">{n.message}</p>
            </Link>
          ))
        )}
      </div>

    </div>
  );
}
