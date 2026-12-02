import { Link } from 'react-router-dom';
import {
  FiArrowUpRight,
  FiBookmark,
  FiCheck,
  FiColumns,
  FiMapPin,
  FiStar,
  FiTrendingUp,
  FiUser,
} from 'react-icons/fi';
import { useAppData } from '../../context/AppDataContext';

export default function StartupCard({ startup, onCompareLimit }) {
  const {
    savedStartupIds,
    toggleSaveStartup,
    comparedStartupIds,
    toggleCompareStartup,
  } = useAppData();

  const saved = savedStartupIds.includes(startup.id);
  const compared = comparedStartupIds.includes(startup.id);

  const handleToggleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaveStartup(startup.id);
  };

  const handleToggleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const result = toggleCompareStartup(startup.id);
    if (result?.limitReached && onCompareLimit) {
      onCompareLimit('You can compare up to 4 startups at once.');
    }
  };

  return (
    <div className="group saas-card saas-card-hover p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={startup.logo}
              alt={startup.name}
              className="w-11 h-11 rounded-md object-cover border border-slate-800 shrink-0"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(startup.name)}&background=10b981&color=0f172a&bold=true`;
              }}
            />
            <div className="min-w-0">
              <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors truncate">
                {startup.name}
              </h3>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400 mt-0.5">
                <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 font-medium">
                  {startup.category}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                  {startup.stage}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleCompare}
              title={compared ? 'Remove from comparison' : 'Add to comparison'}
              aria-label={compared ? `Remove ${startup.name} from comparison` : `Compare ${startup.name}`}
              className={`p-2 rounded-md border transition-colors ${
                compared
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
              }`}
            >
              <FiColumns className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={handleToggleSave}
              title={saved ? 'Remove from watchlist' : 'Save to watchlist'}
              aria-label={saved ? `Remove ${startup.name} from watchlist` : `Save ${startup.name} to watchlist`}
              className={`p-2 rounded-md border transition-colors ${
                saved
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
              }`}
            >
              {saved ? <FiCheck className="w-3.5 h-3.5 stroke-[2.5]" /> : <FiBookmark className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-4">
          {startup.description}
        </p>

        <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 mb-4 pb-3.5 border-b border-slate-800">
          <div className="flex items-center gap-1.5 truncate">
            <FiUser className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{startup.founder}</span>
          </div>
          <div className="flex items-center gap-1.5 truncate">
            <FiMapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{startup.location}</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2 p-2.5 rounded-md bg-slate-950/70 border border-slate-800 text-center">
          <div>
            <span className="block text-[10px] uppercase font-semibold text-slate-400">
              Funding
            </span>
            <span className="tabular-nums text-xs font-bold text-white">
              {startup.funding}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase font-semibold text-slate-400">
              YoY Growth
            </span>
            <span className="tabular-nums text-xs font-bold text-emerald-400 inline-flex items-center justify-center gap-0.5">
              <FiTrendingUp className="w-3 h-3" />
              {startup.growth}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase font-semibold text-slate-400">
              Score
            </span>
            <span className="tabular-nums text-xs font-bold text-amber-400 inline-flex items-center justify-center gap-1">
              <FiStar className="w-3 h-3 fill-amber-400 text-amber-400" />
              {startup.rating}
            </span>
          </div>
        </div>

        <Link
          to={`/startup/${startup.id}`}
          className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-slate-950 hover:bg-emerald-500 hover:text-slate-950 text-slate-200 border border-slate-800 hover:border-emerald-400 text-xs font-semibold transition-colors"
        >
          <span>View Memorandum</span>
          <FiArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
