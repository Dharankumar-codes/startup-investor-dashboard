import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  FiArrowLeft, 
  FiBookmark, 
  FiCheck, 
  FiExternalLink, 
  FiStar, 
  FiMapPin, 
  FiUser, 
  FiCalendar, 
  FiUsers, 
  FiTrendingUp, 
  FiDollarSign,
  FiBriefcase,
  FiCheckCircle,
  FiShield
} from 'react-icons/fi';
import { startupsData } from '../data/startups';
import { isStartupSaved, toggleSaveStartupId } from '../utils/localStorage';

export default function StartupDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);

  const startup = startupsData.find((s) => s.id === Number(id));

  useEffect(() => {
    if (startup) {
      setSaved(isStartupSaved(startup.id));
    }
  }, [startup]);

  if (!startup) {
    return (
      <div className="glass-card rounded-2xl p-12 text-center max-w-md mx-auto my-12 space-y-4">
        <h2 className="text-xl font-bold text-white">Startup Not Found</h2>
        <p className="text-xs text-slate-400">The investment profile you are seeking does not exist in our database.</p>
        <Link
          to="/startups"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Explore Startups</span>
        </Link>
      </div>
    );
  }

  const handleToggleSave = () => {
    const newSavedState = toggleSaveStartupId(startup.id);
    setSaved(newSavedState);
  };

  return (
    <div className="space-y-8 pb-16 max-w-5xl mx-auto">
      
      {/* Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Dealflow</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={handleToggleSave}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs border transition-all ${
              saved
                ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/20'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white hover:border-slate-700'
            }`}
          >
            {saved ? <FiCheck className="w-4 h-4 stroke-[3]" /> : <FiBookmark className="w-4 h-4" />}
            <span>{saved ? 'Saved in Watchlist' : 'Save to Watchlist'}</span>
          </button>

          <a
            href={startup.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 hover:from-emerald-400 hover:to-teal-400 transition-all"
          >
            <span>Visit Company Site</span>
            <FiExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Main Pitch Hero Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-5">
            <img
              src={startup.logo}
              alt={startup.name}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-slate-700 shadow-xl"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(startup.name)}&background=10b981&color=0f172a&bold=true`;
              }}
            />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold">
                  {startup.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-bold">
                  {startup.stage}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-bold">
                  {startup.status}
                </span>
              </div>
              <h1 className="text-3xl font-black text-white">{startup.name}</h1>
              <div className="flex items-center gap-4 text-xs text-slate-400 mt-1">
                <span className="flex items-center gap-1.5">
                  <FiUser className="w-3.5 h-3.5 text-emerald-400" />
                  {startup.founder}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <FiMapPin className="w-3.5 h-3.5 text-teal-400" />
                  {startup.location}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
            <div className="text-right">
              <span className="block text-[10px] uppercase font-bold text-slate-400">Investor Rating</span>
              <span className="text-xl font-extrabold text-amber-400 flex items-center justify-end gap-1">
                <FiStar className="w-4 h-4 fill-amber-400" />
                {startup.rating} / 5.0
              </span>
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-3">
          <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Executive Summary</h3>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
            {startup.description}
          </p>
        </div>

        {/* Key Metrics Grid */}
        {startup.keyMetrics && (
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Verified Unit Metrics</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {startup.keyMetrics.map((metric, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
                  <span className="block text-[10px] uppercase font-bold text-slate-400">{metric.label}</span>
                  <span className="text-lg font-extrabold text-emerald-400 mt-1 block">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Two Column Section: Financial Stats & Investment Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Stats Column */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-5">
          <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
            <FiDollarSign className="w-5 h-5 text-emerald-400" />
            <span>Financial Overview</span>
          </h3>

          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-slate-400 font-semibold">Total Capital Raised:</span>
              <span className="text-white font-extrabold text-sm">{startup.funding}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-slate-400 font-semibold">Current ARR Run-Rate:</span>
              <span className="text-emerald-400 font-extrabold text-sm">{startup.revenue}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-slate-400 font-semibold">YoY Trajectory:</span>
              <span className="text-teal-400 font-extrabold text-sm flex items-center gap-1">
                <FiTrendingUp className="w-3.5 h-3.5" />
                {startup.growth}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-slate-400 font-semibold">Founded Year:</span>
              <span className="text-slate-200 font-bold">{startup.founded}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-slate-400 font-semibold">Headcount:</span>
              <span className="text-slate-200 font-bold">{startup.employees} Employees</span>
            </div>
          </div>
        </div>

        {/* Right Investment Highlights Column */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-slate-800 space-y-5">
          <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
            <FiShield className="w-5 h-5 text-teal-400" />
            <span>Investment Highlights & Moat</span>
          </h3>

          <ul className="space-y-3">
            {startup.investmentHighlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <FiCheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                  {highlight}
                </span>
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
}
