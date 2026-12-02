import { useNavigate } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import KanbanBoard from '../../components/deals/KanbanBoard';
import { FiColumns, FiPlus } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function InvestorDeals() {
  const { investmentRequests, updateDealStatus, getOrCreateConversation } = useAppData();
  const navigate = useNavigate();

  const handleStartChat = (investorId, startupId) => {
    const conv = getOrCreateConversation(investorId, startupId);
    if (conv) {
      navigate('/messages');
    }
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-extrabold mb-2">
            <FiColumns className="w-4 h-4" />
            <span>Visual Deal Pipeline</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">
            Investment Opportunity Kanban
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Track and advance venture deal proposals across diligence, meeting, negotiation, and investment stages.
          </p>
        </div>

        <Link
          to="/investor/explore"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20"
        >
          <FiPlus className="w-4 h-4" />
          <span>Discover New Deals</span>
        </Link>
      </div>

      {/* Kanban Board Component */}
      <KanbanBoard
        requests={investmentRequests}
        onUpdateStatus={updateDealStatus}
        onStartChat={handleStartChat}
      />

    </div>
  );
}
