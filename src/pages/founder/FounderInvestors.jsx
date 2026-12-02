import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUsers, FiCheck, FiX, FiMessageSquare } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import Toast from '../../components/common/Toast';

export default function FounderInvestors() {
  const { currentUser } = useAuth();
  const { startups, investmentRequests, updateDealStatus, getOrCreateConversation } = useAppData();
  const navigate = useNavigate();
  const [toastMsg, setToastMsg] = useState('');

  const founderStartup = startups.find(s => s.founderId === currentUser?.id) || startups[0];
  const incoming = investmentRequests.filter(r => r.startupId === founderStartup?.id);

  const handleAccept = (req) => {
    updateDealStatus(req.id, 'Contacted');
    getOrCreateConversation(req.investorId, req.startupId);
    setToastMsg(`Accepted proposal from ${req.investorName}! Direct chat thread initialized.`);
  };

  const handleReject = (req) => {
    updateDealStatus(req.id, 'Rejected');
    setToastMsg(`Passed on proposal from ${req.investorName}.`);
  };

  const handleChat = (req) => {
    getOrCreateConversation(req.investorId, req.startupId);
    navigate('/messages');
  };

  return (
    <div className="space-y-6 pb-16">
      <Toast message={toastMsg} onClose={() => setToastMsg('')} />

      {/* Header */}
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-extrabold text-white tracking-tight">
          Investor Requests ({incoming.length})
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Review incoming check proposals from venture capital investors.
        </p>
      </div>

      {/* Clean Table / List */}
      <div className="saas-card p-4">
        {incoming.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">
            No investor interest requests received yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {incoming.map((req) => (
              <div key={req.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={req.investorAvatar} alt={req.investorName} className="w-10 h-10 rounded-lg object-cover" />
                  <div>
                    <h4 className="text-xs font-bold text-white">{req.investorName} ({req.investorFirm})</h4>
                    <p className="text-[11px] text-slate-300 italic mt-0.5 max-w-lg">"{req.message}"</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs shrink-0 justify-between md:justify-end">
                  <div className="text-right">
                    <span className="font-extrabold text-emerald-400 text-sm block">{req.amount}</span>
                    <span className="text-[10px] text-slate-400 uppercase font-bold">{req.status}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleChat(req)}
                      className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-indigo-400 border border-slate-800"
                      title="Message Investor"
                    >
                      <FiMessageSquare className="w-4 h-4" />
                    </button>

                    {req.status === 'Interested' && (
                      <>
                        <button
                          onClick={() => handleReject(req)}
                          className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-rose-500/20 text-rose-400 border border-slate-800 font-bold text-xs"
                        >
                          Decline
                        </button>
                        <button
                          onClick={() => handleAccept(req)}
                          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/20"
                        >
                          Accept
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
