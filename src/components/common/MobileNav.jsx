import { NavLink } from 'react-router-dom';
import {
  FiBookmark,
  FiBriefcase,
  FiColumns,
  FiCompass,
  FiGrid,
  FiLayers,
  FiMessageSquare,
  FiPlusCircle,
  FiUsers,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';

export default function MobileNav() {
  const { currentUser, isInvestor } = useAuth();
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
  ];

  const founderLinks = [
    { name: 'Dashboard', path: '/founder/dashboard', icon: FiGrid },
    { name: 'My Startup', path: '/founder/startup', icon: FiBriefcase },
    {
      name: 'Post New',
      path: '/founder/startup/new',
      icon: FiPlusCircle,
      highlight: true,
    },
    { name: 'Requests', path: '/founder/investors', icon: FiUsers },
    {
      name: 'Messages',
      path: '/messages',
      icon: FiMessageSquare,
      badge: unreadMessagesCount,
    },
  ];

  const links = isInvestor ? investorLinks : founderLinks;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 saas-nav border-t border-slate-800 px-2 py-1.5 flex items-center justify-around">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 p-2 rounded-md text-[10px] font-semibold transition-colors relative ${
                isActive
                  ? 'text-emerald-400 font-bold'
                  : link.highlight
                  ? 'text-emerald-400'
                  : 'text-slate-400 hover:text-white'
              }`
            }
          >
            <Icon className="w-4 h-4" />
            <span>{link.name}</span>
            {link.badge > 0 && (
              <span className="tabular-nums absolute top-1 right-1.5 w-4 h-4 bg-emerald-500 text-slate-950 rounded-full flex items-center justify-center text-[9px] font-bold">
                {link.badge}
              </span>
            )}
          </NavLink>
        );
      })}
    </div>
  );
}
