import { Link } from 'react-router-dom';
import { FiTrendingUp, FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="mt-auto bg-slate-950 border-t border-slate-800/80 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center shadow-md shadow-emerald-500/20">
                <FiTrendingUp className="w-5 h-5 text-slate-950 stroke-[2.5]" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Startup<span className="text-gradient-emerald">Invest</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              The premier intelligence and dealflow platform designed for angel investors, venture capitalists, and private equity analysts evaluating high-growth tech startups.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors">
                <FiTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors">
                <FiLinkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors">
                <FiGithub className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-bold text-slate-200 tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition-colors">Home Platform</Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-emerald-400 transition-colors">Analytics Dashboard</Link>
              </li>
              <li>
                <Link to="/startups" className="hover:text-emerald-400 transition-colors">Explore Dealflow</Link>
              </li>
              <li>
                <Link to="/saved" className="hover:text-emerald-400 transition-colors">Saved Watchlist</Link>
              </li>
            </ul>
          </div>

          {/* Sectors */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-bold text-slate-200 tracking-wider">Key Sectors</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>AI & Machine Learning</li>
              <li>FinTech & Payments</li>
              <li>HealthTech & Biotech</li>
              <li>CleanTech & Energy</li>
              <li>Enterprise SaaS</li>
            </ul>
          </div>

          {/* Investor Dispatch */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-bold text-slate-200 tracking-wider">Investor Intelligence</h4>
            <p className="text-xs text-slate-400">Receive weekly curated dealflow memos and ecosystem analytics.</p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="email" 
                  placeholder="investor@fund.com"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg glass-input focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-2 text-xs font-semibold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors shadow-sm shadow-emerald-500/20"
              >
                Subscribe Memo
              </button>
            </form>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} StartupInvest Platform. Built for developer portfolio demonstration.</p>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Investment</span>
            <span>Security Disclosures</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
