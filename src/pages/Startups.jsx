import { useState, useMemo } from 'react';
import { startupsData } from '../data/startups';
import SearchBar from '../components/SearchBar/SearchBar';
import FilterBar from '../components/FilterBar/FilterBar';
import StartupGrid from '../components/StartupGrid/StartupGrid';
import { FiCompass } from 'react-icons/fi';

export default function Startups() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedStage, setSelectedStage] = useState('All Stages');
  const [minFunding, setMinFunding] = useState(0);
  const [minRating, setMinRating] = useState(0);
  const [sortOption, setSortOption] = useState('funding-desc');

  // Combined Multi-Filter and Sorting Logic
  const filteredStartups = useMemo(() => {
    return startupsData
      .filter((startup) => {
        // Search Filter (Name, Category, Founder, Location)
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matches =
            startup.name.toLowerCase().includes(q) ||
            startup.category.toLowerCase().includes(q) ||
            startup.founder.toLowerCase().includes(q) ||
            startup.location.toLowerCase().includes(q);
          if (!matches) return false;
        }

        // Category Filter
        if (selectedCategory !== 'All Categories' && startup.category !== selectedCategory) {
          return false;
        }

        // Stage Filter
        if (selectedStage !== 'All Stages' && startup.stage !== selectedStage) {
          return false;
        }

        // Min Funding Filter
        if (minFunding > 0 && startup.fundingValue < minFunding) {
          return false;
        }

        // Min Rating Filter
        if (minRating > 0 && startup.rating < minRating) {
          return false;
        }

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
  }, [searchQuery, selectedCategory, selectedStage, minFunding, minRating, sortOption]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Categories');
    setSelectedStage('All Stages');
    setMinFunding(0);
    setMinRating(0);
    setSortOption('funding-desc');
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-bold">
          <FiCompass className="w-4 h-4" />
          <span>Venture Capital Dealflow Hub</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Explore Target Startups
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Filter through institutional seed, Series A, and Series B venture opportunities across key global technology clusters.
        </p>

        {/* Top Search Bar */}
        <div className="pt-4">
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            startups={startupsData}
            placeholder="Search by company name, technology sector, founder, or city..."
          />
        </div>
      </div>

      {/* Filter Toolbar */}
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

      {/* Startup Grid */}
      <StartupGrid
        startups={filteredStartups}
        onResetFilters={handleResetFilters}
      />

    </div>
  );
}
