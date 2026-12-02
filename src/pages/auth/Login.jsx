import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiTrendingUp, FiArrowRight, FiUserCheck, FiZap } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { login, loginAsDemo } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('investor@ventureconnect.demo');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = login(email, password);
    setLoading(false);

    if (res.success) {
      navigate(res.user.role === 'INVESTOR' ? '/investor/dashboard' : '/founder/dashboard');
    } else {
      setError(res.error);
    }
  };

  const handleDemoLogin = (role) => {
    const res = loginAsDemo(role);
    if (res.success) {
      navigate(role === 'INVESTOR' ? '/investor/dashboard' : '/founder/dashboard');
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md glass-card rounded-3xl p-8 border border-slate-800 space-y-6 shadow-2xl">
        
        {/* Logo Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <FiTrendingUp className="w-6 h-6 text-slate-950 stroke-[2.5]" />
            </div>
            <span className="text-2xl font-black text-white">
              Venture<span className="text-gradient-emerald">Connect</span>
            </span>
          </Link>
          <p className="text-xs text-slate-400">Sign in to your investment or founder workspace</p>
        </div>

        {/* 1-Click Demo Account Selector */}
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <span className="text-[10px] uppercase font-extrabold tracking-wider text-emerald-400 block text-center flex items-center justify-center gap-1">
            <FiZap className="w-3 h-3" />
            1-Click Demo Testing Accounts
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleDemoLogin('INVESTOR')}
              className="py-2 px-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-all text-center"
            >
              Demo Investor
            </button>
            <button
              type="button"
              onClick={() => handleDemoLogin('FOUNDER')}
              className="py-2 px-3 rounded-xl bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/30 text-xs font-bold transition-all text-center"
            >
              Demo Founder
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-bold text-center">
            {error}
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold uppercase text-[10px] tracking-wider text-slate-400 mb-1">
              Email Address
            </label>
            <div className="relative">
              <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="investor@ventureconnect.demo"
                className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-bold uppercase text-[10px] tracking-wider text-slate-400">
                Password
              </label>
              <Link to="/forgot-password" className="text-[10px] text-emerald-400 hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
          >
            <span>Sign In to Platform</span>
            <FiArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-2 text-xs text-slate-400 border-t border-slate-800">
          Don't have a VentureConnect account?{' '}
          <Link to="/register" className="text-emerald-400 font-bold hover:underline">
            Register Now
          </Link>
        </div>

      </div>
    </div>
  );
}
