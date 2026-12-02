import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBookmark, FiStar, FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { isStartupSaved, toggleSaveStartupId } from '../../utils/localStorage';
import { useAppData } from '../../context/AppDataContext';

export default function StartupCard({ startup }) {
  const { savedStartupIds, toggleSaveStartup } = useAppData();
  const isSaved = savedStartupIds.includes(startup.id);

  const handleToggleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaveStartup(startup.id);
  };

  return (
    <div className="group saas-card saas-card-hover p-5 flex flex-col justify-between h-full">
      
      {/* Header Info */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <img
              src={startup.logo}
              alt={startup.name}
              className="w-10 h-10 rounded-lg object-cover border border-slate-800 shrink-0"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(startup.name)}&background=4f46e5&color=fff&bold=true`;
              }}
            />
            <div>
              <h3 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">
                {startup.name}
              </h3>
              <span className="text-[11px] text-slate-400 font-medium">
                {startup.category} • {startup.stage}
              </span>
            </div>
          </div>

          <button
            onClick={handleToggleSave}
            title={isSaved ? 'Remove from Saved' : 'Save Startup'}
            className={`p-2 rounded-lg border transition-colors ${
              isSaved
                ? 'bg-indigo-600 text-white border-indigo-500'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            {isSaved ? <FiCheck className="w-3.5 h-3.5 stroke-[3]" /> : <FiBookmark className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Tagline */}
        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-4">
          {startup.tagline || startup.description}
        </p>
      </div>

      {/* Metrics & Actions Footer */}
      <div className="pt-3 border-t border-slate-800/80 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Funding</span>
            <span className="font-extrabold text-white">{startup.funding}</span>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Growth</span>
            <span className="font-extrabold text-emerald-400">{startup.growth}</span>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Rating</span>
            <span className="font-extrabold text-amber-400 flex items-center gap-0.5">
              <FiStar className="w-3 h-3 fill-amber-400" />
              {startup.rating}
            </span>
          </div>
        </div>

        <Link
          to={`/startup/${startup.id}`}
          className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-indigo-600 text-slate-200 hover:text-white border border-slate-800 hover:border-indigo-500 text-xs font-bold transition-all group/btn"
        >
          <span>View Memorandum</span>
          <FiArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
        </Link>
      </div>

    </div>
  );
}
