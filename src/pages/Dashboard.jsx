import { useState, useEffect } from 'react';
import { 
  FiGrid, 
  FiDollarSign, 
  FiStar, 
  FiBookmark, 
  FiActivity, 
  FiTrendingUp, 
  FiLayers,
  FiArrowUpRight
} from 'react-icons/fi';
import { startupsData } from '../data/startups';
import { getSavedStartupIds } from '../utils/localStorage';
import StatCard from '../components/StatCard/StatCard';
import CategoryChart from '../components/Charts/CategoryChart';
import FundingGrowthChart from '../components/Charts/FundingGrowthChart';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    setSavedCount(getSavedStartupIds().length);
    const handleStorageChange = () => setSavedCount(getSavedStartupIds().length);
    window.addEventListener('savedStartupsChanged', handleStorageChange);
    return () => window.removeEventListener('savedStartupsChanged', handleStorageChange);
  }, []);

  const totalStartups = startupsData.length;
  const totalFundingNum = startupsData.reduce((acc, curr) => acc + curr.fundingValue, 0);
  const formattedTotalFunding = `$${(totalFundingNum / 1000000).toFixed(1)}M`;
  const avgRating = (startupsData.reduce((acc, curr) => acc + curr.rating, 0) / totalStartups).toFixed(1);

  // Stage distribution
  const stageCounts = startupsData.reduce((acc, curr) => {
    acc[curr.stage] = (acc[curr.stage] || 0) + 1;
    return acc;
  }, {});

  // Fictional recent activity events
  const recentActivities = [
    { id: 1, text: "AeroSynth Robotics issued Series B term sheet for $42.0M", time: "10 mins ago", type: "Term Sheet" },
    { id: 2, text: "VerdeVolt Energy achieved UL battery certification", time: "1 hour ago", type: "Milestone" },
    { id: 3, text: "NexusAI Dynamics added 12 new Enterprise Pilots", time: "3 hours ago", type: "Traction" },
    { id: 4, text: "BioSynth Technologies signed $18M pharma co-dev agreement", time: "5 hours ago", type: "Deal" },
    { id: 5, text: "CipherGuard Security passed NIST post-quantum audit", time: "1 day ago", type: "Audit" }
  ];

  return (
    <div className="space-y-8 pb-16">
      
      {/* Dashboard Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-bold mb-2">
            <FiGrid className="w-3.5 h-3.5" />
            <span>Market Portfolio Intelligence</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Institutional Investor Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time aggregate data, growth velocity, and capital deployment metrics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/startups"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all"
          >
            <span>Explore All {totalStartups} Startups</span>
            <FiArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Top 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Startups"
          value={`${totalStartups}`}
          change="+3 this month"
          isPositive={true}
          icon={FiGrid}
          description="Active dealflow profiles"
          accentColor="emerald"
        />
        <StatCard
          title="Total Capital Raised"
          value={formattedTotalFunding}
          change="+18.4% YoY"
          isPositive={true}
          icon={FiDollarSign}
          description="Across all portfolio deals"
          accentColor="blue"
        />
        <StatCard
          title="Average Investor Score"
          value={`${avgRating} / 5.0`}
          change="+0.2 rating boost"
          isPositive={true}
          icon={FiStar}
          description="Peer investor evaluation"
          accentColor="gold"
        />
        <StatCard
          title="Saved Watchlist"
          value={`${savedCount}`}
          change="Persistent storage"
          isPositive={true}
          icon={FiBookmark}
          description="Bookmarked target deals"
          accentColor="purple"
        />
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CategoryChart startups={startupsData} />
        <FundingGrowthChart startups={startupsData} />
      </div>

      {/* Bottom Grid: Stage Breakdown & Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Investment Stage Breakdown */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <FiLayers className="w-5 h-5 text-emerald-400" />
              <span>Investment Stage Breakdown</span>
            </div>
            <span className="text-xs text-slate-400">Distribution</span>
          </div>

          <div className="space-y-3 pt-2">
            {Object.entries(stageCounts).map(([stage, count]) => {
              const pct = Math.round((count / totalStartups) * 100);
              return (
                <div key={stage} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-white block">{stage}</span>
                    <span className="text-[11px] text-slate-400">{count} Startups ({pct}%)</span>
                  </div>
                  <div className="w-24 h-2 rounded-full bg-slate-950 overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Investor Activity Feed */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <FiActivity className="w-5 h-5 text-teal-400 animate-pulse" />
              <span>Recent Dealflow Activity</span>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 font-bold">
              Live Feed
            </span>
          </div>

          <div className="space-y-3">
            {recentActivities.map((act) => (
              <div key={act.id} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between hover:bg-slate-900 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 rounded text-[10px] uppercase font-extrabold bg-slate-800 text-emerald-400 border border-slate-700">
                    {act.type}
                  </span>
                  <span className="text-xs font-semibold text-slate-200">{act.text}</span>
                </div>
                <span className="text-[11px] text-slate-400 shrink-0 ml-2">{act.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
