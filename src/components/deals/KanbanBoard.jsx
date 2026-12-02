import { PIPELINE_STAGES } from '../../data/investments';
import { FiChevronRight, FiChevronLeft, FiMessageSquare } from 'react-icons/fi';

export default function KanbanBoard({ requests, onUpdateStatus, onStartChat }) {
  // Only display key active stages: Interested, Meeting, Due Diligence, Negotiation, Invested
  const visibleStages = PIPELINE_STAGES.filter(s => s.id !== 'Contacted' && s.id !== 'Rejected');

  return (
    <div className="flex gap-4 overflow-x-auto pb-6 pt-2">
      {visibleStages.map((col) => {
        const colRequests = requests.filter((r) => r.status === col.id || (col.id === 'Interested' && r.status === 'Contacted'));

        return (
          <div
            key={col.id}
            className="w-64 shrink-0 saas-card p-3.5 space-y-3 flex flex-col max-h-[650px]"
          >
            {/* Column Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                <h4 className="text-xs font-bold text-white">{col.label}</h4>
              </div>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-slate-400">
                {colRequests.length}
              </span>
            </div>

            {/* Cards Column */}
            <div className="space-y-2.5 flex-1 overflow-y-auto pr-1">
              {colRequests.length === 0 ? (
                <div className="p-4 text-center text-[11px] text-slate-500 rounded-lg border border-dashed border-slate-800">
                  No deals
                </div>
              ) : (
                colRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-3.5 rounded-lg bg-slate-900/80 hover:bg-slate-900 border border-slate-800 space-y-2 text-xs transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-white">{req.startupName}</span>
                      <span className="text-xs font-extrabold text-indigo-400">{req.amount}</span>
                    </div>

                    <span className="text-[11px] text-slate-400 block truncate">
                      {req.investorName} ({req.investorFirm})
                    </span>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                      <button
                        onClick={() => onStartChat(req.investorId, req.startupId)}
                        className="p-1 text-slate-400 hover:text-white"
                        title="Chat"
                      >
                        <FiMessageSquare className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-1">
                        {col.id !== 'Interested' && (
                          <button
                            onClick={() => {
                              const prevIdx = visibleStages.findIndex(s => s.id === col.id) - 1;
                              if (prevIdx >= 0) onUpdateStatus(req.id, visibleStages[prevIdx].id);
                            }}
                            className="p-1 text-slate-400 hover:text-white"
                            title="Back"
                          >
                            <FiChevronLeft className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {col.id !== 'Invested' && (
                          <button
                            onClick={() => {
                              const nextIdx = visibleStages.findIndex(s => s.id === col.id) + 1;
                              if (nextIdx < visibleStages.length) onUpdateStatus(req.id, visibleStages[nextIdx].id);
                            }}
                            className="p-1 text-indigo-400 hover:text-indigo-300"
                            title="Advance"
                          >
                            <FiChevronRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
