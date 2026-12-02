import { Link } from 'react-router-dom';
import {
  FiActivity,
  FiArrowUpRight,
  FiColumns,
  FiDatabase,
} from 'react-icons/fi';
import { useAppData } from '../../context/AppDataContext';
import {
  calculateInvestorMetrics,
  calculatePortfolioMonthlyRevenue,
} from '../../utils/calculations';
import SectorPieChart from '../../components/analytics/SectorPieChart';
import GrowthBarChart from '../../components/analytics/GrowthBarChart';
import { formatTimeAgo } from '../../utils/formatters';

export default function InvestorDashboard() {
  const {
    startups,
    investmentRequests,
    savedStartupIds,
    comparedStartupIds,
    activities,
  } = useAppData();

  const metrics = calculateInvestorMetrics(
    startups,
    investmentRequests,
    savedStartupIds
  );
  const portfolioRevenueData = calculatePortfolioMonthlyRevenue(startups);
  const topOpportunities = startups.slice(0, 4);

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <FiDatabase className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>
            Showing <strong className="text-white">Sample Venture Dataset</strong> persisted locally in browser <code className="text-emerald-400">localStorage</code>.
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/investor/compare"
            className="inline-flex items-center gap-1.5 text-indigo-400 hover:underline font-semibold"
          >
            <FiColumns className="w-3.5 h-3.5" />
            <span>Compare ({comparedStartupIds.length})</span>
          </Link>
          <Link
            to="/investor/explore"
            className="inline-flex items-center gap-1 text-emerald-400 hover:underline font-semibold"
          >
            <span>Explore Startups</span>
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 4 Key Metric Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="saas-card p-5 space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Tracked Capital
          </span>
          <span className="tabular-nums text-2xl sm:text-3xl font-extrabold text-white block">
            {metrics.formattedTotalFunding}
          </span>
          <span className="tabular-nums text-xs text-emerald-400 font-semibold block">
            +{metrics.avgGrowthNum}% Avg YoY
          </span>
        </div>

        <div className="saas-card p-5 space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Active Deals
          </span>
          <span className="tabular-nums text-2xl sm:text-3xl font-extrabold text-indigo-400 block">
            {metrics.activePipelineCount}
          </span>
          <span className="text-xs text-slate-400 font-medium block">
            In Pipeline
          </span>
        </div>

        <div className="saas-card p-5 space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Opportunities
          </span>
          <span className="tabular-nums text-2xl sm:text-3xl font-extrabold text-white block">
            {metrics.totalStartups}
          </span>
          <span className="tabular-nums text-xs text-slate-400 font-medium block">
            Avg Score {metrics.avgRatingNum}/5
          </span>
        </div>

        <div className="saas-card p-5 space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Saved Watchlist
          </span>
          <span className="tabular-nums text-2xl sm:text-3xl font-extrabold text-amber-400 block">
            {metrics.savedCount}
          </span>
          <span className="text-xs text-slate-400 font-medium block">
            Bookmarked Deals
          </span>
        </div>
      </div>

      {/* Recharts Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GrowthBarChart
            title="Portfolio Aggregate Monthly Revenue ($K)"
            subtitle="Summed monthly run-rate across tracked sample startups"
            data={portfolioRevenueData}
          />
        </div>
        <div>
          <SectorPieChart startups={startups} />
        </div>
      </div>

      {/* Bottom: Top Opportunities List + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 saas-card p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white">
              Top Venture Opportunities
            </h3>
            <Link
              to="/investor/explore"
              className="text-xs text-indigo-400 font-bold hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-800/80">
            {topOpportunities.map((s) => (
              <div
                key={s.id}
                className="py-3 flex flex-wrap items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={s.logo}
                    alt={s.name}
                    className="w-8 h-8 rounded object-cover border border-slate-800 shrink-0"
                  />
                  <div className="min-w-0">
                    <Link
                      to={`/startup/${s.id}`}
                      className="text-xs font-bold text-white hover:text-emerald-400 transition-colors block truncate"
                    >
                      {s.name}
                    </Link>
                    <span className="text-[11px] text-slate-400 block truncate">
                      {s.category} &bull; {s.stage}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-5 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block">
                      Funding
                    </span>
                    <span className="tabular-nums font-bold text-white">
                      {s.funding}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">
                      Growth
                    </span>
                    <span className="tabular-nums font-bold text-emerald-400">
                      {s.growth}
                    </span>
                  </div>
                  <Link
                    to={`/startup/${s.id}`}
                    aria-label={`Open ${s.name} memorandum`}
                    className="p-1.5 rounded bg-slate-950 hover:bg-emerald-500 text-slate-300 hover:text-slate-950 border border-slate-800 transition-colors"
                  >
                    <FiArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="saas-card p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white">Recent Activity</h3>
            <FiActivity className="w-4 h-4 text-indigo-400" />
          </div>

          <div className="space-y-3">
            {activities.slice(0, 5).map((act) => (
              <div key={act.id} className="text-xs space-y-0.5">
                <span className="font-bold text-white block">{act.userName}</span>
                <p className="text-[11px] text-slate-400">
                  {act.action}{' '}
                  <strong className="text-indigo-400">{act.target}</strong>
                </p>
                <span className="text-[10px] text-slate-500 block">
                  {formatTimeAgo(act.timestamp)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
