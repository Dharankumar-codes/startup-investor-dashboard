import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiColumns, FiCompass, FiDatabase } from 'react-icons/fi';
import { useAppData } from '../../context/AppDataContext';
import SearchBar from '../../components/SearchBar/SearchBar';
import FilterBar from '../../components/FilterBar/FilterBar';
import StartupGrid from '../../components/StartupGrid/StartupGrid';
import Toast from '../../components/common/Toast';

export default function InvestorExplore() {
  const { startups, comparedStartupIds } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedStage, setSelectedStage] = useState('All Stages');
  const [minFunding, setMinFunding] = useState(0);
  const [minRating, setMinRating] = useState(0);
  const [sortOption, setSortOption] = useState('funding-desc');
  const [toastMsg, setToastMsg] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Brief initial hydration feedback for clean loading state visibility
  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 180);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredStartups = useMemo(() => {
    return startups
      .filter((s) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matches =
            s.name.toLowerCase().includes(q) ||
            s.category.toLowerCase().includes(q) ||
            s.founder.toLowerCase().includes(q) ||
            s.location.toLowerCase().includes(q);
          if (!matches) return false;
        }

        if (selectedCategory !== 'All Categories' && s.category !== selectedCategory)
          return false;
        if (selectedStage !== 'All Stages' && s.stage !== selectedStage) return false;
        if (minFunding > 0 && s.fundingValue < minFunding) return false;
        if (minRating > 0 && s.rating < minRating) return false;

        return true;
      })
      .sort((a, b) => {
        switch (sortOption) {
          case 'funding-desc':
            return b.fundingValue - a.fundingValue;
          case 'funding-asc':
            return a.fundingValue - b.fundingValue;
          case 'growth-desc':
            return b.growthValue - a.growthValue;
          case 'rating-desc':
            return b.rating - a.rating;
          case 'name-asc':
            return a.name.localeCompare(b.name);
          default:
            return 0;
        }
      });
  }, [
    startups,
    searchQuery,
    selectedCategory,
    selectedStage,
    minFunding,
    minRating,
    sortOption,
  ]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Categories');
    setSelectedStage('All Stages');
    setMinFunding(0);
    setMinRating(0);
    setSortOption('funding-desc');
  };

  return (
    <div className="space-y-6 pb-16">
      <Toast message={toastMsg} onClose={() => setToastMsg('')} />

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-800">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <FiCompass className="w-3.5 h-3.5" />
            <span>Startup Discovery</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Explore Venture Opportunities
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 flex items-center gap-1.5">
            <FiDatabase className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>Sample dataset across AI, FinTech, CleanTech, HealthTech, and SaaS.</span>
          </p>
        </div>

        <div className="w-full lg:max-w-md">
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            startups={startups}
            placeholder="Search by startup, sector, founder, or city..."
          />
        </div>
      </div>

      {comparedStartupIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-indigo-500/30 bg-indigo-950/30 px-4 py-2.5 text-xs">
          <span className="text-slate-200">
            <strong className="text-indigo-300">{comparedStartupIds.length}</strong>{' '}
            {comparedStartupIds.length === 1 ? 'startup' : 'startups'} selected for comparison (max 4).
          </span>
          <Link
            to="/investor/compare"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
          >
            <FiColumns className="w-3.5 h-3.5" />
            <span>Open Comparison</span>
          </Link>
        </div>
      )}

      <FilterBar
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedStage={selectedStage}
        setSelectedStage={setSelectedStage}
        minFunding={minFunding}
        setMinFunding={setMinFunding}
        minRating={minRating}
        setMinRating={setMinRating}
        sortOption={sortOption}
        setSortOption={setSortOption}
        onReset={handleResetFilters}
        totalResults={filteredStartups.length}
      />

      <StartupGrid
        startups={filteredStartups}
        loading={isLoading}
        onResetFilters={handleResetFilters}
        onCompareLimit={(msg) => setToastMsg(msg)}
      />
    </div>
  );
}
