import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  FiSearch, 
  FiBell, 
  FiUser, 
  FiLogOut, 
  FiMenu, 
  FiX, 
  FiRefreshCw
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { formatTimeAgo } from '../../utils/formatters';

export default function TopNavbar({ onToggleMobileNav }) {
  const { currentUser, logout, loginAsDemo } = useAuth();
  const { startups, notifications, markNotificationsAsRead } = useAppData();
  const navigate = useNavigate();
  const location = useLocation();

  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const searchRef = useRef(null);
  const notifRef = useRef(null);
  const userRef = useRef(null);

  // Derive dynamic page title based on route
  const getPageTitle = () => {
    const p = location.pathname;
    if (p.includes('/investor/dashboard')) return 'Investor Overview';
    if (p.includes('/investor/explore')) return 'Startup Discovery';
    if (p.includes('/investor/compare')) return 'Startup Comparison';
    if (p.includes('/investor/watchlist')) return 'Saved Watchlist';
    if (p.includes('/investor/deals')) return 'Deal Pipeline';
    if (p.includes('/founder/dashboard')) return 'Founder Dashboard';
    if (p.includes('/founder/startup/new')) return 'Post Startup';
    if (p.includes('/founder/startup')) return 'My Startup';
    if (p.includes('/founder/investors')) return 'Investor Requests';
    if (p.includes('/messages')) return 'Messages';
    if (p.includes('/meetings')) return 'Meetings';
    if (p.includes('/notifications')) return 'Notifications';
    if (p.includes('/profile')) return 'Account Profile';
    if (p.includes('/startup/')) return 'Investment Memorandum';
    return 'VentureConnect';
  };

  const searchResults = searchQuery.trim() ? startups.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
    s.category.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
    s.founder.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
    s.location.toLowerCase().includes(searchQuery.toLowerCase().trim())
  ).slice(0, 5) : [];

  const userNotifs = notifications.filter(n => currentUser && n.recipientId === currentUser.id);
  const unreadNotifsCount = userNotifs.filter(n => !n.read).length;

  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowSearchDropdown(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifDropdown(false);
      if (userRef.current && !userRef.current.contains(e.target)) setShowUserDropdown(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectSearchItem = (id) => {
    setShowSearchDropdown(false);
    setSearchQuery('');
    navigate(`/startup/${id}`);
  };

  const handleSwitchDemoRole = () => {
    const nextRole = currentUser?.role === 'INVESTOR' ? 'FOUNDER' : 'INVESTOR';
    loginAsDemo(nextRole);
    setShowUserDropdown(false);
  };

  return (
    <header className="sticky top-0 z-30 saas-nav h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      
      {/* Left: Mobile Button & Page Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileNav}
          className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
        >
          <FiMenu className="w-5 h-5" />
        </button>

        <h1 className="text-base font-bold text-white tracking-tight hidden sm:block">
          {getPageTitle()}
        </h1>
      </div>

      {/* Center: Search Bar */}
      <div ref={searchRef} className="relative flex-1 max-w-md mx-auto">
        <div className="relative flex items-center">
          <FiSearch className="absolute left-3.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchDropdown(e.target.value.trim().length > 0);
            }}
            onFocus={() => searchQuery.trim() && setShowSearchDropdown(true)}
            placeholder="Search startups, sectors, founders..."
            className="w-full pl-9 pr-8 py-1.5 text-xs rounded-lg saas-input placeholder-slate-500 font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setShowSearchDropdown(false);
              }}
              className="absolute right-3 text-slate-400 hover:text-white"
            >
              <FiX className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Autocomplete Dropdown */}
        {showSearchDropdown && searchResults.length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-2 saas-card p-2 shadow-xl border border-slate-800 z-50">
            <div className="px-2 py-1 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-800">
              Matching Startups ({searchResults.length})
            </div>
            <div className="divide-y divide-slate-800/60 max-h-56 overflow-y-auto">
              {searchResults.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleSelectSearchItem(item.id)}
                  className="p-2 hover:bg-slate-800/80 rounded-lg cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <img src={item.logo} alt={item.name} className="w-6 h-6 rounded object-cover" />
                    <span className="text-xs font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400">{item.funding}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right: Notifications & User Avatar */}
      <div className="flex items-center gap-3">
        
        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => {
              setShowNotifDropdown(!showNotifDropdown);
              if (!showNotifDropdown) markNotificationsAsRead();
            }}
            className="relative p-2 rounded-lg bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800"
            title="Notifications"
          >
            <FiBell className="w-4 h-4" />
            {unreadNotifsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-indigo-600 text-white rounded-full flex items-center justify-center text-[9px] font-bold">
                {unreadNotifsCount}
              </span>
            )}
          </button>

          {showNotifDropdown && (
            <div className="absolute right-0 top-full mt-2 w-72 saas-card p-3 shadow-xl border border-slate-800 z-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2">
                <span className="text-xs font-bold text-white">Notifications</span>
                <Link to="/notifications" onClick={() => setShowNotifDropdown(false)} className="text-[10px] text-indigo-400 font-bold">
                  View All
                </Link>
              </div>
              <div className="divide-y divide-slate-800/60 max-h-60 overflow-y-auto space-y-1">
                {userNotifs.length === 0 ? (
                  <div className="p-3 text-center text-xs text-slate-400">No new notifications.</div>
                ) : (
                  userNotifs.slice(0, 3).map((n) => (
                    <Link
                      key={n.id}
                      to={n.link || '/notifications'}
                      onClick={() => setShowNotifDropdown(false)}
                      className="block p-2 rounded-lg hover:bg-slate-800/60"
                    >
                      <span className="text-xs font-bold text-white block">{n.title}</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">{formatTimeAgo(n.createdAt)}</span>
                    </Link>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Avatar */}
        {currentUser ? (
          <div ref={userRef} className="relative">
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center gap-2 p-1 rounded-lg hover:bg-slate-900 border border-slate-800"
            >
              <img src={currentUser.avatar} alt={currentUser.name} className="w-7 h-7 rounded-md object-cover" />
              <span className="text-xs font-bold text-white hidden lg:inline">{currentUser.name}</span>
            </button>

            {showUserDropdown && (
              <div className="absolute right-0 top-full mt-2 w-48 saas-card p-2 shadow-xl border border-slate-800 z-50 space-y-1">
                <div className="px-2 py-1.5 border-b border-slate-800">
                  <span className="text-xs font-bold text-white block truncate">{currentUser.name}</span>
                  <span className="text-[10px] text-indigo-400 font-bold block uppercase">{currentUser.role}</span>
                </div>
                <Link to="/profile" onClick={() => setShowUserDropdown(false)} className="block px-2 py-1.5 text-xs text-slate-300 hover:text-white rounded hover:bg-slate-800">
                  My Profile
                </Link>
                <button onClick={handleSwitchDemoRole} className="w-full text-left px-2 py-1.5 text-xs text-slate-300 hover:text-white rounded hover:bg-slate-800">
                  Switch Role
                </button>
                <button onClick={logout} className="w-full text-left px-2 py-1.5 text-xs text-rose-400 hover:bg-rose-500/10 rounded">
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login" className="px-3 py-1 rounded-lg bg-indigo-600 text-xs font-bold text-white">
            Sign In
          </Link>
        )}

      </div>

    </header>
  );
}
