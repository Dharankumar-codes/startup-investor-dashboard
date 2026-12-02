import StartupCard from '../StartupCard/StartupCard';
import { FiInbox, FiRefreshCw } from 'react-icons/fi';

export default function StartupGrid({
  startups,
  loading = false,
  onResetFilters,
  onCompareLimit,
}) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="saas-card p-5 space-y-4 animate-pulse"
            aria-label="Loading startup cards"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-md bg-slate-800" />
              <div className="space-y-2 flex-1">
                <div className="h-4 w-2/3 rounded bg-slate-800" />
                <div className="h-3 w-1/2 rounded bg-slate-800" />
              </div>
            </div>
            <div className="h-8 rounded bg-slate-800" />
            <div className="h-14 rounded bg-slate-800" />
          </div>
        ))}
      </div>
    );
  }

  if (!startups || startups.length === 0) {
    return (
      <div className="saas-card p-10 text-center max-w-lg mx-auto my-8 space-y-4">
        <div className="w-12 h-12 rounded-md bg-slate-950 border border-slate-800 flex items-center justify-center mx-auto text-slate-400">
          <FiInbox className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-white">No Startups Found</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          No investment targets match your current search query or filter criteria. Adjust your filters or reset to browse all sample opportunities.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors"
          >
            <FiRefreshCw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {startups.map((startup) => (
        <StartupCard
          key={startup.id}
          startup={startup}
          onCompareLimit={onCompareLimit}
        />
      ))}
    </div>
  );
}
