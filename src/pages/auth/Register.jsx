import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiUser, FiMapPin, FiTrendingUp, FiCheckCircle, FiBriefcase, FiCompass } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState('INVESTOR');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [location, setLocation] = useState('San Francisco, CA');
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const res = register({
      name,
      email,
      password,
      role,
      location,
      bio
    });

    if (res.success) {
      navigate(role === 'INVESTOR' ? '/investor/dashboard' : '/founder/dashboard');
    } else {
      setError(res.error);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-lg glass-card rounded-3xl p-8 border border-slate-800 space-y-6 shadow-2xl">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <FiTrendingUp className="w-6 h-6 text-slate-950 stroke-[2.5]" />
            </div>
            <span className="text-2xl font-black text-white">
              Venture<span className="text-gradient-emerald">Connect</span>
            </span>
          </Link>
          <p className="text-xs text-slate-400">Create your account to start evaluating or pitching deals</p>
        </div>

        {/* Role Picker Radio */}
        <div className="grid grid-cols-2 gap-3 p-1.5 rounded-2xl bg-slate-900 border border-slate-800">
          <button
            type="button"
            onClick={() => setRole('INVESTOR')}
            className={`py-3 px-4 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 ${
              role === 'INVESTOR'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FiCompass className="w-4 h-4" />
            <span>I'm an Investor</span>
          </button>

          <button
            type="button"
            onClick={() => setRole('FOUNDER')}
            className={`py-3 px-4 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 ${
              role === 'FOUNDER'
                ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 shadow-md shadow-teal-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FiBriefcase className="w-4 h-4" />
            <span>I'm a Founder</span>
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-bold text-center">
            {error}
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold uppercase text-[10px] tracking-wider text-slate-400 mb-1">
                Full Name
              </label>
              <div className="relative">
                <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl glass-input text-xs font-medium text-white"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold uppercase text-[10px] tracking-wider text-slate-400 mb-1">
                Location
              </label>
              <div className="relative">
                <FiMapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="San Francisco, CA"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl glass-input text-xs font-medium text-white"
                />
              </div>
            </div>
          </div>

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
                placeholder="alex@fund.com"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold uppercase text-[10px] tracking-wider text-slate-400 mb-1">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold uppercase text-[10px] tracking-wider text-slate-400 mb-1">
              Short Bio / Investment Thesis
            </label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Brief description of your fund focus or startup mission..."
              className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition-all"
          >
            Create {role === 'INVESTOR' ? 'Investor' : 'Founder'} Account
          </button>
        </form>

        <div className="text-center pt-2 text-xs text-slate-400 border-t border-slate-800">
          Already have an account?{' '}
          <Link to="/login" className="text-emerald-400 font-bold hover:underline">
            Sign In Here
          </Link>
        </div>

      </div>
    </div>
  );
}
