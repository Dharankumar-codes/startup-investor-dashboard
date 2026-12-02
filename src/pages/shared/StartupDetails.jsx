import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  FiArrowLeft, 
  FiBookmark, 
  FiCheck, 
  FiColumns,
  FiExternalLink, 
  FiStar, 
  FiMapPin, 
  FiUser, 
  FiDollarSign,
  FiTrendingUp,
  FiShield,
  FiSend,
  FiCheckCircle
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import ExpressInterestModal from '../../components/startups/ExpressInterestModal';
import GrowthBarChart from '../../components/analytics/GrowthBarChart';
import Toast from '../../components/common/Toast';

export default function StartupDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, isInvestor } = useAuth();
  const {
    startups,
    savedStartupIds,
    toggleSaveStartup,
    comparedStartupIds = [],
    toggleCompareStartup,
  } = useAppData();

  const [showInterestModal, setShowInterestModal] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const startup = startups.find((s) => s.id === Number(id));
  const isSaved = startup ? savedStartupIds.includes(startup.id) : false;
  const isCompared = startup ? comparedStartupIds.includes(startup.id) : false;

  if (!startup) {
    return (
      <div className="saas-card p-12 text-center max-w-md mx-auto my-12 space-y-4">
        <h2 className="text-xl font-bold text-white">Startup Profile Not Found</h2>
        <p className="text-xs text-slate-400">The investment profile you are seeking does not exist.</p>
        <Link to="/investor/explore" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white font-bold text-xs">
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Explore</span>
        </Link>
      </div>
    );
  }

  const handleToggleBookmark = () => {
    toggleSaveStartup(startup.id);
    setToastMsg(isSaved ? `Removed ${startup.name} from watchlist` : `Saved ${startup.name} to watchlist`);
  };

  const handleToggleCompare = () => {
    const res = toggleCompareStartup(startup.id);
    if (res?.limitReached) {
      setToastMsg('You can compare up to 4 startups at once.');
      return;
    }
    setToastMsg(isCompared ? `Removed ${startup.name} from comparison` : `Added ${startup.name} to comparison`);
  };

  return (
    <div className="space-y-8 pb-16 max-w-6xl mx-auto">
      <Toast message={toastMsg} onClose={() => setToastMsg('')} />

      {/* Express Interest Dialog */}
      <ExpressInterestModal
        isOpen={showInterestModal}
        onClose={() => setShowInterestModal(false)}
        startup={startup}
        onSuccess={(msg) => setToastMsg(msg)}
      />

      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2.5">
          {isInvestor && (
            <button
              type="button"
              onClick={handleToggleCompare}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md font-semibold text-xs border transition-colors ${
                isCompared
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white'
              }`}
            >
              <FiColumns className="w-3.5 h-3.5" />
              <span>{isCompared ? 'In Comparison' : 'Compare'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleToggleBookmark}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md font-semibold text-xs border transition-colors ${
              isSaved
                ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white'
            }`}
          >
            {isSaved ? <FiCheck className="w-3.5 h-3.5 stroke-[2.5]" /> : <FiBookmark className="w-3.5 h-3.5" />}
            <span>{isSaved ? 'Saved in Watchlist' : 'Save to Watchlist'}</span>
          </button>
        </div>
      </div>

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-4">
          <img
            src={startup.logo}
            alt={startup.name}
            className="w-16 h-16 rounded-xl object-cover border border-slate-700 shrink-0"
          />
          <div>
            <h1 className="text-2xl font-extrabold text-white">{startup.name}</h1>
            <p className="text-xs text-indigo-400 font-semibold mt-0.5">{startup.tagline}</p>
            <div className="flex items-center gap-3 text-xs text-slate-400 mt-2">
              <span>{startup.category}</span>
              <span>•</span>
              <span>{startup.location}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-amber-400 font-bold">
                <FiStar className="w-3.5 h-3.5 fill-amber-400" />
                {startup.rating}
              </span>
            </div>
          </div>
        </div>

        {isInvestor && (
          <button
            onClick={() => setShowInterestModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-indigo-600/20 transition-all"
          >
            <FiSend className="w-4 h-4" />
            <span>Express Investment Interest</span>
          </button>
        )}
      </div>

      {/* Clean 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN (65%) */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="saas-card p-6 space-y-3">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Executive Summary</h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">{startup.description}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="saas-card p-5 space-y-2">
              <span className="text-[10px] uppercase font-bold text-rose-400">Market Problem</span>
              <p className="text-xs text-slate-300 leading-relaxed">{startup.problem}</p>
            </div>

            <div className="saas-card p-5 space-y-2">
              <span className="text-[10px] uppercase font-bold text-emerald-400">Product Solution</span>
              <p className="text-xs text-slate-300 leading-relaxed">{startup.solution}</p>
            </div>
          </div>

          <div className="saas-card p-6 space-y-4">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Traction & Commercial Moat</h3>
            <p className="text-xs text-slate-200 leading-relaxed">{startup.traction}</p>
            
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <span className="text-[10px] uppercase font-bold text-slate-500">Business Model</span>
              <p className="text-xs text-slate-300">{startup.businessModel}</p>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN (35%) */}
        <div className="space-y-6">
          
          <div className="saas-card p-6 space-y-4">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 border-b border-slate-800 pb-2">
              Financial Summary
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between pb-2 border-b border-slate-800/60">
                <span className="text-slate-400">Total Funding:</span>
                <span className="font-extrabold text-white">{startup.funding}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-800/60">
                <span className="text-slate-400">Valuation:</span>
                <span className="font-extrabold text-white">{startup.valuation}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-800/60">
                <span className="text-slate-400">ARR Run-Rate:</span>
                <span className="font-extrabold text-emerald-400">{startup.revenue}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-800/60">
                <span className="text-slate-400">YoY Trajectory:</span>
                <span className="font-extrabold text-indigo-400">{startup.growth}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-800/60">
                <span className="text-slate-400">Stage:</span>
                <span className="font-bold text-slate-200">{startup.stage}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-800/60">
                <span className="text-slate-400">Founder:</span>
                <span className="font-bold text-slate-200">{startup.founder}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Employees:</span>
                <span className="font-bold text-slate-200">{startup.employees}</span>
              </div>
            </div>

            {isInvestor && (
              <button
                onClick={() => setShowInterestModal(true)}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-md shadow-indigo-600/20 transition-all mt-2"
              >
                Express Investment Interest
              </button>
            )}
          </div>

          <div className="saas-card p-6 space-y-3">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Market Size</h3>
            <p className="text-xs text-slate-200 font-semibold">{startup.marketSize}</p>
          </div>

        </div>

      </div>

      {/* Analytics Chart & Highlights Below */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GrowthBarChart
          title={`${startup.name} Monthly Revenue Growth ($K)`}
          data={startup.monthlyRevenueHistory}
        />

        <div className="saas-card p-6 space-y-4">
          <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 border-b border-slate-800 pb-2">
            Investment Moat & Highlights
          </h3>
          <ul className="space-y-2.5 text-xs text-slate-300">
            {startup.investmentHighlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <FiCheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

    </div>
  );
}
