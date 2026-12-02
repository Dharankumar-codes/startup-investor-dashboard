import { FiBarChart2, FiTrendingUp, FiStar } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function FundingGrowthChart({ startups }) {
  // Sort top 5 growth leaders
  const topGrowth = [...startups]
    .sort((a, b) => b.growthValue - a.growthValue)
    .slice(0, 5);

  const maxGrowth = Math.max(...topGrowth.map(s => s.growthValue), 1);

  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <FiBarChart2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Top YoY Growth Leaders</h3>
            <p className="text-xs text-slate-400">Highest trajectory dealflow targets in current portfolio</p>
          </div>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-slate-900 text-emerald-400 font-semibold border border-slate-800 flex items-center gap-1">
          <FiTrendingUp className="w-3.5 h-3.5" />
          Top 5
        </span>
      </div>

      <div className="space-y-5">
        {topGrowth.map((startup, index) => {
          const heightPercent = Math.round((startup.growthValue / maxGrowth) * 100);

          return (
            <Link
              key={startup.id}
              to={`/startup/${startup.id}`}
              className="block p-3 rounded-xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800/80 transition-all duration-200 group"
            >
              <div className="flex items-center justify-between text-xs font-semibold mb-2">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-md bg-slate-800 text-slate-400 font-bold flex items-center justify-center text-[10px]">
                    #{index + 1}
                  </span>
                  <img
                    src={startup.logo}
                    alt={startup.name}
                    className="w-7 h-7 rounded-lg object-cover border border-slate-700"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(startup.name)}&background=10b981&color=0f172a`;
                    }}
                  />
                  <span className="text-white font-bold group-hover:text-emerald-400 transition-colors">
                    {startup.name}
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 font-extrabold flex items-center gap-1">
                    <FiTrendingUp className="w-3 h-3" />
                    {startup.growth}
                  </span>
                  <span className="text-amber-400 font-bold flex items-center gap-0.5 text-[11px]">
                    <FiStar className="w-3 h-3 fill-amber-400" />
                    {startup.rating}
                  </span>
                </div>
              </div>

              {/* Bar visualization */}
              <div className="w-full h-2.5 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 transition-all duration-700 shadow-md shadow-emerald-500/20"
                  style={{ width: `${heightPercent}%` }}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
