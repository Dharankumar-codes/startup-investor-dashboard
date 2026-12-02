import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBookmark, FiTrash2, FiCompass, FiArrowRight } from 'react-icons/fi';
import { startupsData } from '../data/startups';
import { getSavedStartupIds, clearAllSavedStartups } from '../utils/localStorage';
import StartupGrid from '../components/StartupGrid/StartupGrid';

export default function SavedStartups() {
  const [savedStartups, setSavedStartups] = useState([]);

  const loadSavedStartups = () => {
    const savedIds = getSavedStartupIds();
    const matches = startupsData.filter((s) => savedIds.includes(s.id));
    setSavedStartups(matches);
  };

  useEffect(() => {
    loadSavedStartups();
    const handleStorageChange = () => loadSavedStartups();
    window.addEventListener('savedStartupsChanged', handleStorageChange);
    return () => window.removeEventListener('savedStartupsChanged', handleStorageChange);
  }, []);

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all bookmarked startups from your saved watchlist?')) {
      clearAllSavedStartups();
      setSavedStartups([]);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-bold mb-2">
            <FiBookmark className="w-4 h-4" />
            <span>Persistent Watchlist Pipeline</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Saved Startup Deals ({savedStartups.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Tracked targets stored locally in your browser session for persistent evaluation.
          </p>
        </div>

        {savedStartups.length > 0 && (
          <button
            onClick={handleClearAll}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-rose-500/20 text-rose-400 border border-slate-800 hover:border-rose-500/40 text-xs font-bold transition-all"
          >
            <FiTrash2 className="w-4 h-4" />
            <span>Clear Watchlist</span>
          </button>
        )}
      </div>

      {/* Content Grid or Empty State */}
      {savedStartups.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center max-w-lg mx-auto space-y-6 my-12">
          <div className="w-20 h-20 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-emerald-400 shadow-xl shadow-emerald-500/10">
            <FiBookmark className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-extrabold text-white">Your Saved Pipeline is Empty</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              You haven't bookmarked any startups yet. Explore our dealflow hub and click the bookmark button on any startup card to save it for later review.
            </p>
          </div>
          <Link
            to="/startups"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-sm shadow-xl shadow-emerald-500/20 hover:from-emerald-400 hover:to-teal-400 transition-all"
          >
            <FiCompass className="w-4 h-4" />
            <span>Discover Startups Now</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <StartupGrid startups={savedStartups} />
      )}

    </div>
  );
}
