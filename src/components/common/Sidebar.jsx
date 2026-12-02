import { NavLink } from 'react-router-dom';
import {
  FiBookmark,
  FiBriefcase,
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiColumns,
  FiCompass,
  FiGrid,
  FiLayers,
  FiLogOut,
  FiMessageSquare,
  FiPlusCircle,
  FiSettings,
  FiTrendingUp,
  FiUser,
  FiUsers,
  FiX,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';

export default function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen = false,
  onCloseMobile = () => {},
}) {
  const { currentUser, isInvestor, logout, loginAsDemo } = useAuth();
  const {
    savedStartupIds,
    comparedStartupIds = [],
    conversations,
    investmentRequests,
  } = useAppData();

  if (!currentUser) return null;

  const unreadMessagesCount = conversations.reduce((acc, c) => {
    return acc + (c.unreadCount?.[currentUser.id] || 0);
  }, 0);

  const investorLinks = [
    { name: 'Dashboard', path: '/investor/dashboard', icon: FiGrid },
    { name: 'Explore', path: '/investor/explore', icon: FiCompass },
    {
      name: 'Compare',
      path: '/investor/compare',
      icon: FiLayers,
      badge: comparedStartupIds.length,
    },
    {
      name: 'Watchlist',
      path: '/investor/watchlist',
      icon: FiBookmark,
      badge: savedStartupIds.length,
    },
    {
      name: 'Deals',
      path: '/investor/deals',
      icon: FiColumns,
      badge: investmentRequests.filter((r) => r.status !== 'Rejected').length,
    },
    {
      name: 'Messages',
      path: '/messages',
      icon: FiMessageSquare,
      badge: unreadMessagesCount,
    },
    { name: 'Meetings', path: '/meetings', icon: FiCalendar },
  ];

  const founderLinks = [
    { name: 'Dashboard', path: '/founder/dashboard', icon: FiGrid },
    { name: 'My Startup', path: '/founder/startup', icon: FiBriefcase },
    {
      name: 'Post Startup',
      path: '/founder/startup/new',
      icon: FiPlusCircle,
      highlight: true,
    },
    {
      name: 'Investor Requests',
      path: '/founder/investors',
      icon: FiUsers,
      badge: investmentRequests.filter(
        (r) => r.founderId === currentUser.id && r.status === 'Interested'
      ).length,
    },
    {
      name: 'Messages',
      path: '/messages',
      icon: FiMessageSquare,
      badge: unreadMessagesCount,
    },
    { name: 'Meetings', path: '/meetings', icon: FiCalendar },
  ];

  const links = isInvestor ? investorLinks : founderLinks;

  const handleSwitchRole = () => {
    loginAsDemo(currentUser.role === 'INVESTOR' ? 'FOUNDER' : 'INVESTOR');
    onCloseMobile();
  };

  const renderSidebarBody = (isMobile = false) => {
    const isCollapsed = isMobile ? false : collapsed;
    return (
      <>
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
          <NavLink
            to="/"
            onClick={onCloseMobile}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 rounded-md bg-emerald-500 flex items-center justify-center text-slate-950 shrink-0">
              <FiTrendingUp className="w-4 h-4 stroke-[2.5]" />
            </div>
            {!isCollapsed && (
              <span className="text-base font-bold text-white tracking-tight">
                Venture<span className="text-emerald-400">Connect</span>
              </span>
            )}
          </NavLink>

          {isMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="p-1.5 rounded bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
            >
              <FiX className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              className="p-1 rounded bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              title={collapsed ? 'Expand' : 'Collapse'}
            >
              {collapsed ? (
                <FiChevronRight className="w-3.5 h-3.5" />
              ) : (
                <FiChevronLeft className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                      : link.highlight
                      ? 'bg-indigo-600 text-white font-bold hover:bg-indigo-500'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900'
                  }`
                }
              >
                <div className="flex items-center gap-3 truncate">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      link.highlight ? 'text-white' : 'text-slate-400'
                    }`}
                  />
                  {!isCollapsed && <span className="truncate">{link.name}</span>}
                </div>
                {!isCollapsed && link.badge > 0 && (
                  <span className="tabular-nums px-2 py-0.5 text-[10px] font-bold bg-slate-800 text-emerald-400 border border-slate-700 rounded-full">
                    {link.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>

        <div className="p-3 border-t border-slate-800 space-y-1">
          <NavLink
            to="/profile"
            onClick={onCloseMobile}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-emerald-500/15 text-emerald-400'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900'
              }`
            }
          >
            <FiUser className="w-4 h-4 text-slate-400 shrink-0" />
            {!isCollapsed && <span>Profile</span>}
          </NavLink>

          <button
            type="button"
            onClick={handleSwitchRole}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
            title="Switch Role"
          >
            <FiSettings className="w-4 h-4 text-slate-400 shrink-0" />
            {!isCollapsed && (
              <span className="truncate">Role ({currentUser.role})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onCloseMobile();
              logout();
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors"
            title="Sign Out"
          >
            <FiLogOut className="w-4 h-4 shrink-0" />
            {!isCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </>
    );
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/75 md:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 flex flex-col bg-[#090d16] border-r border-slate-800 transition-transform duration-200 md:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {renderSidebarBody(true)}
      </aside>

      <aside
        className={`hidden md:flex flex-col sticky top-0 h-screen bg-[#090d16] border-r border-slate-800 transition-all duration-200 z-40 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {renderSidebarBody(false)}
      </aside>
    </>
  );
}
