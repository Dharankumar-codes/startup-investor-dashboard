import { CATEGORIES, STAGES, SORT_OPTIONS } from '../../data/startups';
import { FiRefreshCw, FiSliders } from 'react-icons/fi';

export default function FilterBar({
  selectedCategory,
  setSelectedCategory,
  selectedStage,
  setSelectedStage,
  minFunding,
  setMinFunding,
  minRating,
  setMinRating,
  sortOption,
  setSortOption,
  onReset,
  totalResults
}) {
  const fundingOptions = [
    { label: 'Any Funding', value: 0 },
    { label: '$5M+', value: 5000000 },
    { label: '$10M+', value: 10000000 },
    { label: '$20M+', value: 20000000 },
  ];

  const ratingOptions = [
    { label: 'Any Score', value: 0 },
    { label: '★ 4.5+', value: 4.5 },
    { label: '★ 4.8+', value: 4.8 },
  ];

  const isFiltered = 
    selectedCategory !== 'All Categories' || 
    selectedStage !== 'All Stages' || 
    minFunding > 0 || 
    minRating > 0 || 
    sortOption !== 'funding-desc';

  return (
    <div className="saas-card p-4 mb-6 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-400">
          <FiSliders className="w-4 h-4 text-indigo-400" />
          <span className="font-bold text-white">{totalResults} Startups Match</span>
        </div>

        {isFiltered && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-indigo-400 hover:underline font-bold text-xs"
          >
            <FiRefreshCw className="w-3 h-3" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full py-2 px-3 rounded-lg saas-input text-xs font-medium cursor-pointer"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat} className="bg-slate-900 text-white">{cat}</option>
          ))}
        </select>

        <select
          value={selectedStage}
          onChange={(e) => setSelectedStage(e.target.value)}
          className="w-full py-2 px-3 rounded-lg saas-input text-xs font-medium cursor-pointer"
        >
          {STAGES.map((stage) => (
            <option key={stage} value={stage} className="bg-slate-900 text-white">{stage}</option>
          ))}
        </select>

        <select
          value={minFunding}
          onChange={(e) => setMinFunding(Number(e.target.value))}
          className="w-full py-2 px-3 rounded-lg saas-input text-xs font-medium cursor-pointer"
        >
          {fundingOptions.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-slate-900 text-white">{opt.label}</option>
          ))}
        </select>

        <select
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="w-full py-2 px-3 rounded-lg saas-input text-xs font-medium cursor-pointer"
        >
          {ratingOptions.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-slate-900 text-white">{opt.label}</option>
          ))}
        </select>

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="w-full py-2 px-3 rounded-lg saas-input text-xs font-semibold text-indigo-400 cursor-pointer"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-slate-900 text-white">{opt.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
