import { Link } from 'react-router-dom';
import { FiLock, FiHome, FiRefreshCw } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

export default function AccessDenied() {
  const { currentUser, loginAsDemo } = useAuth();

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12 px-4">
      <div className="glass-card rounded-3xl p-8 sm:p-12 text-center max-w-lg w-full border border-slate-800 space-y-6 shadow-2xl">
        <div className="w-20 h-20 rounded-3xl bg-rose-500/10 text-rose-400 border border-rose-500/20 flex items-center justify-center mx-auto shadow-lg shadow-rose-500/10">
          <FiLock className="w-10 h-10" />
        </div>
        
        <div className="space-y-2">
          <span className="text-xs uppercase font-extrabold tracking-widest text-rose-400">Access Restricted</span>
          <h1 className="text-3xl font-extrabold text-white">Role Permission Required</h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            This route is reserved for <strong className="text-white">{currentUser?.role === 'INVESTOR' ? 'FOUNDER' : 'INVESTOR'}</strong> role accounts.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => loginAsDemo(currentUser?.role === 'INVESTOR' ? 'FOUNDER' : 'INVESTOR')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold shadow-md shadow-emerald-500/20"
          >
            <FiRefreshCw className="w-4 h-4" />
            <span>Switch to {currentUser?.role === 'INVESTOR' ? 'Founder' : 'Investor'} Role</span>
          </button>

          <Link
            to={currentUser?.role === 'INVESTOR' ? '/investor/dashboard' : '/founder/dashboard'}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-bold"
          >
            <FiHome className="w-4 h-4 text-emerald-400" />
            <span>Go to My Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
