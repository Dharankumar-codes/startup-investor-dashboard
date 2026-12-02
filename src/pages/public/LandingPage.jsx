import { useNavigate } from 'react-router-dom';
import {
  FiArrowRight,
  FiAward,
  FiCompass,
  FiDatabase,
  FiLock,
  FiShield,
  FiUsers,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { seedStartups } from '../../data/startups';
import { seedUsers } from '../../data/users';

export default function LandingPage() {
  const { loginAsDemo } = useAuth();
  const navigate = useNavigate();
  const featured = seedStartups.slice(0, 3);

  const handleDemoLogin = (role) => {
    const res = loginAsDemo(role);
    if (res?.success) {
      navigate(role === 'FOUNDER' ? '/founder/dashboard' : '/investor/dashboard');
    }
  };

  const totalFundingMillions = (
    seedStartups.reduce((sum, item) => sum + (item.fundingValue || 0), 0) / 1000000
  ).toFixed(1);
  const avgYoYGrowth = Math.round(
    seedStartups.reduce((sum, item) => sum + (item.growthValue || 0), 0) /
      Math.max(1, seedStartups.length)
  );
  const uniqueSectorsCount = new Set(seedStartups.map((item) => item.category)).size;

  return (
    <div className="space-y-16 pb-16">
      <section className="pt-10 lg:pt-16 pb-12 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <FiDatabase className="w-3.5 h-3.5" />
            <span>VentureConnect &bull; Sample Venture Dataset</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Where Ambitious Founders Meet{' '}
            <span className="text-emerald-400">Disciplined Capital</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Explore sample venture opportunities, analyze sector allocation with Recharts, compare startup unit economics side by side, and manage deal pipelines directly in your browser.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto pt-2">
            <button
              type="button"
              onClick={() => handleDemoLogin('INVESTOR')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-colors"
            >
              <FiCompass className="w-4 h-4" />
              <span>Explore as Investor (Demo)</span>
              <FiArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => handleDemoLogin('FOUNDER')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold text-sm transition-colors"
            >
              <FiUsers className="w-4 h-4 text-indigo-400" />
              <span>Open Founder View (Demo)</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8">
            <div className="saas-card p-5 text-center">
              <span className="block text-[10px] uppercase font-bold text-slate-400">
                Sample Tracked Capital
              </span>
              <span className="tabular-nums text-2xl font-extrabold text-emerald-400 mt-1 block">
                ${totalFundingMillions}M
              </span>
            </div>
            <div className="saas-card p-5 text-center">
              <span className="block text-[10px] uppercase font-bold text-slate-400">
                Sample Startups
              </span>
              <span className="tabular-nums text-2xl font-extrabold text-white mt-1 block">
                {seedStartups.length}
              </span>
            </div>
            <div className="saas-card p-5 text-center">
              <span className="block text-[10px] uppercase font-bold text-slate-400">
                Sectors Covered
              </span>
              <span className="tabular-nums text-2xl font-extrabold text-indigo-400 mt-1 block">
                {uniqueSectorsCount}
              </span>
            </div>
            <div className="saas-card p-5 text-center">
              <span className="block text-[10px] uppercase font-bold text-slate-400">
                Avg YoY Growth ({seedUsers.length} Demo Users)
              </span>
              <span className="tabular-nums text-2xl font-extrabold text-amber-400 mt-1 block">
                +{avgYoYGrowth}%
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-emerald-400">
            Sample Dealflow
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Featured Venture Opportunities
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Representative startup profiles stored locally for portfolio evaluation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featured.map((s) => (
            <div key={s.id} className="saas-card p-5 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={s.logo}
                  alt={s.name}
                  className="w-11 h-11 rounded-md object-cover border border-slate-800"
                />
                <div>
                  <h3 className="text-sm font-bold text-white">{s.name}</h3>
                  <span className="text-xs text-emerald-400 font-semibold">
                    {s.category} &bull; {s.stage}
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-300 line-clamp-2">{s.description}</p>
              <div className="grid grid-cols-2 gap-2 p-3 rounded-md bg-slate-950/70 border border-slate-800 text-center text-xs font-bold">
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase">
                    Capital Raised
                  </span>
                  <span className="tabular-nums text-white">{s.funding}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase">
                    YoY Trajectory
                  </span>
                  <span className="tabular-nums text-emerald-400">{s.growth}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4">
        <div className="saas-card p-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2.5">
            <FiShield className="w-7 h-7 text-emerald-400 mx-auto" />
            <h4 className="text-sm font-bold text-white">Institutional Diligence</h4>
            <p className="text-xs text-slate-400">
              Compare ARR, burn rate, valuation, and retention across startups side by side.
            </p>
          </div>
          <div className="space-y-2.5">
            <FiLock className="w-7 h-7 text-indigo-400 mx-auto" />
            <h4 className="text-sm font-bold text-white">LocalStorage Persistence</h4>
            <p className="text-xs text-slate-400">
              Watchlists, comparison selections, and deal stages persist cleanly in browser storage.
            </p>
          </div>
          <div className="space-y-2.5">
            <FiAward className="w-7 h-7 text-amber-400 mx-auto" />
            <h4 className="text-sm font-bold text-white">Kanban Deal Pipeline</h4>
            <p className="text-xs text-slate-400">
              Track deal progression from initial interest through diligence and negotiation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
