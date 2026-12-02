import { Link } from 'react-router-dom';
import { FiArrowRight, FiBookmark, FiCompass, FiTrash2 } from 'react-icons/fi';
import { useAppData } from '../../context/AppDataContext';
import StartupGrid from '../../components/StartupGrid/StartupGrid';

export default function InvestorWatchlist() {
  const { startups, savedStartupIds, toggleSaveStartup } = useAppData();

  const savedStartups = startups.filter((s) => savedStartupIds.includes(s.id));

  const handleClearAll = () => {
    if (
      window.confirm(
        'Are you sure you want to clear all bookmarked startups from your saved watchlist?'
      )
    ) {
      savedStartupIds.forEach((id) => toggleSaveStartup(id));
    }
  };

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
            <FiBookmark className="w-3.5 h-3.5" />
            <span>Persistent Watchlist</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Saved Watchlist ({savedStartups.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Bookmarked startup targets saved in browser localStorage.
          </p>
        </div>

        {savedStartups.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-slate-900 hover:bg-rose-500/15 text-rose-400 border border-slate-800 hover:border-rose-500/40 text-xs font-semibold transition-colors"
          >
            <FiTrash2 className="w-3.5 h-3.5" />
            <span>Clear Watchlist</span>
          </button>
        )}
      </div>

      {savedStartups.length === 0 ? (
        <div className="saas-card p-10 text-center max-w-lg mx-auto space-y-4 my-10">
          <div className="w-12 h-12 rounded-md bg-slate-950 border border-slate-800 flex items-center justify-center mx-auto text-emerald-400">
            <FiBookmark className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-white">
              Your Watchlist is Empty
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Click the bookmark icon on any startup card during discovery to save it to your portfolio watchlist.
            </p>
          </div>
          <Link
            to="/investor/explore"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors"
          >
            <FiCompass className="w-4 h-4" />
            <span>Explore Dealflow</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <StartupGrid startups={savedStartups} />
      )}
    </div>
  );
}
