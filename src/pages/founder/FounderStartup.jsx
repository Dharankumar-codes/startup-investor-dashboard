import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiBriefcase, 
  FiEdit, 
  FiPlusCircle, 
  FiExternalLink, 
  FiDollarSign, 
  FiTrendingUp, 
  FiCheckCircle, 
  FiSave 
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import Toast from '../../components/common/Toast';

export default function FounderStartup() {
  const { currentUser } = useAuth();
  const { startups, updateStartup } = useAppData();
  const [toastMsg, setToastMsg] = useState('');

  const startup = startups.find(s => s.founderId === currentUser?.id) || startups[0];

  const [isEditing, setIsEditing] = useState(false);
  const [tagline, setTagline] = useState(startup?.tagline || '');
  const [description, setDescription] = useState(startup?.description || '');
  const [problem, setProblem] = useState(startup?.problem || '');
  const [solution, setSolution] = useState(startup?.solution || '');

  const handleSave = (e) => {
    e.preventDefault();
    if (!startup) return;

    updateStartup({
      ...startup,
      tagline,
      description,
      problem,
      solution
    });

    setIsEditing(false);
    setToastMsg("Startup profile updated successfully!");
  };

  if (!startup) {
    return (
      <div className="glass-card rounded-3xl p-12 text-center max-w-lg mx-auto my-12 space-y-4">
        <FiBriefcase className="w-12 h-12 text-slate-600 mx-auto" />
        <h3 className="text-xl font-extrabold text-white">No Startup Profile Created</h3>
        <p className="text-xs text-slate-400">You have not published a startup profile on VentureConnect yet.</p>
        <Link
          to="/founder/startup/new"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20"
        >
          <FiPlusCircle className="w-4 h-4" />
          <span>Publish Startup Now</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16 max-w-5xl mx-auto">
      <Toast message={toastMsg} onClose={() => setToastMsg('')} />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-extrabold mb-2">
            <FiBriefcase className="w-4 h-4" />
            <span>Founder Startup Management</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">
            {startup.name} Profile
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage your company information, financial highlights, and pitch details.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isEditing ? (
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20"
            >
              <FiSave className="w-4 h-4" />
              <span>Save Profile Changes</span>
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-slate-800 text-xs font-extrabold transition-colors"
            >
              <FiEdit className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          )}

          <Link
            to={`/startup/${startup.id}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold"
          >
            <span>Public Investor View</span>
            <FiExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Profile Overview Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
        <div className="flex items-center gap-5 pb-6 border-b border-slate-800">
          <img
            src={startup.logo}
            alt={startup.name}
            className="w-16 h-16 rounded-2xl object-cover border border-slate-700"
          />
          <div>
            <h2 className="text-2xl font-black text-white">{startup.name}</h2>
            <span className="text-xs text-emerald-400 font-bold">{startup.category} • {startup.stage} • {startup.location}</span>
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Company Tagline</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Executive Summary / Description</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Market Problem Statement</label>
              <textarea
                rows={2}
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Product Solution</label>
              <textarea
                rows={2}
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>
          </form>
        ) : (
          <div className="space-y-5 text-xs text-slate-300">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-slate-400 block mb-1">Tagline</span>
              <p className="text-sm font-semibold text-white">{startup.tagline}</p>
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase text-slate-400 block mb-1">Executive Summary</span>
              <p className="leading-relaxed">{startup.description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
                <span className="text-[10px] font-extrabold uppercase text-rose-400 block">Market Problem</span>
                <p>{startup.problem}</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
                <span className="text-[10px] font-extrabold uppercase text-emerald-400 block">Product Solution</span>
                <p>{startup.solution}</p>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
