import { Link } from 'react-router-dom';
import { FiCompass, FiHome } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
      <div className="saas-card p-8 sm:p-10 text-center max-w-md w-full space-y-5">
        <div className="w-14 h-14 rounded-md bg-slate-950 border border-slate-800 flex items-center justify-center mx-auto text-emerald-400">
          <FiCompass className="w-7 h-7" />
        </div>

        <div className="space-y-1.5">
          <span className="tabular-nums text-xs font-bold uppercase tracking-wider text-emerald-400">
            Error 404
          </span>
          <h1 className="text-2xl font-bold text-white">Page Not Found</h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            The venture route you requested does not exist or has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors"
          >
            <FiHome className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/investor/explore"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-bold transition-colors"
          >
            <FiCompass className="w-4 h-4 text-emerald-400" />
            <span>Explore Startups</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
