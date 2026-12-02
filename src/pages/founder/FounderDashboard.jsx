import { Link } from 'react-router-dom';
import { 
  FiPlusCircle, 
  FiArrowUpRight, 
  FiActivity, 
  FiUsers 
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { calculateFounderMetrics } from '../../utils/calculations';
import GrowthBarChart from '../../components/analytics/GrowthBarChart';

export default function FounderDashboard() {
  const { currentUser } = useAuth();
  const { startups, investmentRequests, updateDealStatus, activities } = useAppData();

  const founderStartup = startups.find(s => s.founderId === currentUser?.id) || startups[0];
  const metrics = calculateFounderMetrics(founderStartup, investmentRequests);

  const incomingRequests = investmentRequests.filter(r => r.startupId === founderStartup?.id);

  return (
    <div className="space-y-8 pb-16">
      
      {/* 4 Simple Key Metric Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="saas-card p-5 space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Valuation</span>
          <span className="text-2xl sm:text-3xl font-extrabold text-white block">{metrics.valuation}</span>
          <span className="text-xs text-slate-400 font-medium block">Target: {metrics.target}</span>
        </div>

        <div className="saas-card p-5 space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Investor Interest</span>
          <span className="text-2xl sm:text-3xl font-extrabold text-indigo-400 block">{metrics.requestsCount} Proposals</span>
          <span className="text-xs text-emerald-400 font-semibold block">{metrics.acceptedCount} Accepted</span>
        </div>

        <div className="saas-card p-5 space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Profile Views</span>
          <span className="text-2xl sm:text-3xl font-extrabold text-white block">{metrics.profileViews}</span>
          <span className="text-xs text-slate-400 font-medium block">+38% this month</span>
        </div>

        <div className="saas-card p-5 space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">ARR Run-Rate</span>
          <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400 block">{metrics.revenue}</span>
          <span className="text-xs text-slate-400 font-medium block">Verified ARR</span>
        </div>
      </div>

      {/* Primary Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GrowthBarChart
          title={`${founderStartup?.name || "Startup"} Revenue Growth ($K)`}
          data={founderStartup?.monthlyRevenueHistory}
        />
        <GrowthBarChart
          title={`${founderStartup?.name || "Startup"} User Base Growth`}
          data={founderStartup?.userGrowthHistory?.map(u => ({ month: u.month, revenue: Math.round(u.users / 100) }))}
        />
      </div>

      {/* Bottom: Recent Investor Requests & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Investor Requests */}
        <div className="lg:col-span-2 saas-card p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white">Recent Investor Interest Requests</h3>
            <Link to="/founder/investors" className="text-xs text-indigo-400 font-bold hover:underline flex items-center gap-1">
              <span>View All</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-800/80">
            {incomingRequests.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">No investor requests received yet.</div>
            ) : (
              incomingRequests.map((req) => (
                <div key={req.id} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-white">{req.investorName} ({req.investorFirm})</h4>
                    <span className="text-[11px] text-slate-400 block italic">"{req.message}"</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-extrabold text-emerald-400">{req.amount}</span>
                    {req.status === 'Interested' ? (
                      <button
                        onClick={() => updateDealStatus(req.id, 'Contacted')}
                        className="px-3 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                      >
                        Accept
                      </button>
                    ) : (
                      <span className="text-[10px] text-slate-400 font-bold uppercase">{req.status}</span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="saas-card p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white">Platform Activity</h3>
            <FiActivity className="w-4 h-4 text-indigo-400" />
          </div>

          <div className="space-y-3">
            {activities.slice(0, 4).map((act) => (
              <div key={act.id} className="text-xs space-y-0.5">
                <span className="font-bold text-white block">{act.userName}</span>
                <p className="text-[11px] text-slate-400">
                  {act.action} <strong className="text-indigo-400">{act.target}</strong>
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
