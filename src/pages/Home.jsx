import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FiTrendingUp, 
  FiSearch, 
  FiArrowRight, 
  FiCheckCircle, 
  FiShield, 
  FiZap, 
  FiBarChart2, 
  FiGlobe,
  FiCompass,
  FiGrid
} from 'react-icons/fi';
import { startupsData } from '../data/startups';
import StartupCard from '../components/StartupCard/StartupCard';
import SearchBar from '../components/SearchBar/SearchBar';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  // Featured startups (top 3 by rating)
  const featuredStartups = [...startupsData]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  // Platform stats calculation
  const totalStartups = startupsData.length;
  const totalFundingNum = startupsData.reduce((acc, curr) => acc + curr.fundingValue, 0);
  const formattedTotalFunding = `$${(totalFundingNum / 1000000).toFixed(1)}M`;
  const avgGrowthNum = Math.round(startupsData.reduce((acc, curr) => acc + curr.growthValue, 0) / totalStartups);

  return (
    <div className="space-y-16 lg:space-y-24 pb-16">
      
      {/* Hero Section */}
      <section className="relative pt-8 lg:pt-16 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Badge pill */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold mb-8 animate-pulse">
            <FiZap className="w-4 h-4" />
            <span>Next-Generation Venture Capital Dealflow Engine</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] max-w-4xl mx-auto mb-6">
            Discover, Evaluate & Track <br />
            <span className="text-gradient-emerald">High-Growth Startups</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            The institutional investor dashboard for discovering disruptive venture-backed startups, auditing key unit metrics, and managing private dealflow pipelines.
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-12">
            <Link
              to="/startups"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-base shadow-xl shadow-emerald-500/25 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <FiCompass className="w-5 h-5" />
              <span>Explore Dealflow</span>
              <FiArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-800 hover:border-slate-700 font-extrabold text-base transition-all duration-300"
            >
              <FiGrid className="w-5 h-5 text-emerald-400" />
              <span>Market Dashboard</span>
            </Link>
          </div>

          {/* Search Bar Preview */}
          <div className="max-w-2xl mx-auto mb-16">
            <SearchBar 
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              startups={startupsData}
              placeholder="Search 15+ startups by name, sector (e.g. AI), founder, or location..."
            />
          </div>

          {/* Platform Statistics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            <div className="glass-card rounded-2xl p-5 border border-slate-800 text-center">
              <span className="block text-[11px] uppercase font-bold text-slate-400 tracking-wider">Target Startups</span>
              <span className="text-3xl font-extrabold text-white mt-1 block">{totalStartups}+</span>
              <span className="text-[11px] text-emerald-400 font-medium mt-1 block">Active Profiles</span>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-slate-800 text-center">
              <span className="block text-[11px] uppercase font-bold text-slate-400 tracking-wider">Total Capital Raised</span>
              <span className="text-3xl font-extrabold text-emerald-400 mt-1 block">{formattedTotalFunding}</span>
              <span className="text-[11px] text-slate-400 font-medium mt-1 block">Institutional Capital</span>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-slate-800 text-center">
              <span className="block text-[11px] uppercase font-bold text-slate-400 tracking-wider">Avg YoY Growth</span>
              <span className="text-3xl font-extrabold text-teal-400 mt-1 block">+{avgGrowthNum}%</span>
              <span className="text-[11px] text-teal-400 font-medium mt-1 block">Verified Trajectory</span>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-slate-800 text-center">
              <span className="block text-[11px] uppercase font-bold text-slate-400 tracking-wider">Avg Investor Score</span>
              <span className="text-3xl font-extrabold text-amber-400 mt-1 block">4.8 / 5.0</span>
              <span className="text-[11px] text-slate-400 font-medium mt-1 block">Peer Reviewed</span>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Startups Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-bold mb-2">
              <FiTrendingUp className="w-3.5 h-3.5" />
              <span>Curated Selection</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Featured High-Conviction Startups
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Highest rated technology companies currently raising capital in our ecosystem.
            </p>
          </div>

          <Link
            to="/startups"
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-bold text-sm group"
          >
            <span>View All {startupsData.length} Deals</span>
            <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredStartups.map((startup) => (
            <StartupCard key={startup.id} startup={startup} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 lg:p-12 border border-slate-800 bg-gradient-to-b from-slate-900/80 to-slate-950">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">How StartupInvest Works</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Streamline your investment evaluation workflow in three effortless steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 relative">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-black text-xl">
                01
              </div>
              <h3 className="text-lg font-bold text-white">Filter & Discover</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Filter startups across 12+ industry verticals, capital raised, YoY growth trajectory, and institutional stage.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 relative">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20 flex items-center justify-center font-black text-xl">
                02
              </div>
              <h3 className="text-lg font-bold text-white">Audit Investment Memos</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Inspect founder credentials, location data, unit metrics, patent portfolios, and investment highlights.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 relative">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center font-black text-xl">
                03
              </div>
              <h3 className="text-lg font-bold text-white">Bookmark & Track</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Save prospective targets into your browser local storage pipeline for continuous monitoring and diligence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Investor Benefits Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Built For VC & Angel Analysts</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Institutional features engineered for rapid deal sourcing and rigorous evaluation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl glass-card border border-slate-800 space-y-3">
            <FiShield className="w-8 h-8 text-emerald-400" />
            <h4 className="text-base font-bold text-white">Verified Metrics</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Standardized ARR, gross margin, customer retention, and growth metrics across every listing.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-slate-800 space-y-3">
            <FiSearch className="w-8 h-8 text-teal-400" />
            <h4 className="text-base font-bold text-white">Real-Time Search</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Instant multi-field search engine supporting search by startup name, founder, city, or technology.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-slate-800 space-y-3">
            <FiBarChart2 className="w-8 h-8 text-cyan-400" />
            <h4 className="text-base font-bold text-white">Market Analytics</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Visual category distribution charts and growth trajectory leaderboards on the interactive dashboard.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-slate-800 space-y-3">
            <FiGlobe className="w-8 h-8 text-purple-400" />
            <h4 className="text-base font-bold text-white">Persistent Pipeline</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Save deals to your persistent browser local storage watchlist without needing external accounts.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
