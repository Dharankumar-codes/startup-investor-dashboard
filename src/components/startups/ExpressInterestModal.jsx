import { useState } from 'react';
import Modal from '../common/Modal';
import { FiDollarSign, FiSend, FiClock, FiLayers } from 'react-icons/fi';
import { useAppData } from '../../context/AppDataContext';

export default function ExpressInterestModal({ isOpen, onClose, startup, onSuccess }) {
  const { expressInterest } = useAppData();
  const [amount, setAmount] = useState('$500,000');
  const [stage, setStage] = useState(startup?.stage || 'Series A');
  const [timeline, setTimeline] = useState('30 Days');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  if (!startup) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    expressInterest({
      startupId: startup.id,
      amount,
      stage,
      timeline,
      message: message.trim() || `Expressing $${amount} investment interest in ${startup.name}.`
    });

    setLoading(false);
    onSuccess(`Investment proposal sent to ${startup.founder}!`);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Express Investment Interest - ${startup.name}`}>
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        
        {/* Startup summary banner */}
        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
          <img
            src={startup.logo}
            alt={startup.name}
            className="w-10 h-10 rounded-xl object-cover border border-slate-700"
          />
          <div>
            <h4 className="text-sm font-extrabold text-white">{startup.name}</h4>
            <span className="text-[11px] text-slate-400">Founder: {startup.founder} • {startup.stage}</span>
          </div>
        </div>

        {/* Investment Amount */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Proposed Investment Amount
          </label>
          <div className="relative">
            <FiDollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
            <input
              type="text"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="$500,000"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl glass-input text-xs font-bold text-white"
            />
          </div>
        </div>

        {/* Target Stage & Timeline */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              Target Round Stage
            </label>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="w-full py-2.5 px-3 rounded-xl glass-input text-xs font-medium cursor-pointer"
            >
              <option value="Pre-Seed" className="bg-slate-900">Pre-Seed</option>
              <option value="Seed" className="bg-slate-900">Seed</option>
              <option value="Series A" className="bg-slate-900">Series A</option>
              <option value="Series B" className="bg-slate-900">Series B</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              Expected Timeline
            </label>
            <select
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="w-full py-2.5 px-3 rounded-xl glass-input text-xs font-medium cursor-pointer"
            >
              <option value="Immediate" className="bg-slate-900">Immediate (1-2 wks)</option>
              <option value="30 Days" className="bg-slate-900">30 Days</option>
              <option value="60 Days" className="bg-slate-900">60 Days</option>
              <option value="Exploring" className="bg-slate-900">Exploring / Soft Interest</option>
            </select>
          </div>
        </div>

        {/* Message to Founder */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Note / Introductory Message to Founder
          </label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Introduce your fund, check size criteria, and key questions for the founder..."
            className="w-full p-3 rounded-xl glass-input text-xs font-medium"
          />
        </div>

        {/* Submit Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold shadow-lg shadow-emerald-500/20"
          >
            <FiSend className="w-4 h-4" />
            <span>Submit Proposal</span>
          </button>
        </div>

      </form>
    </Modal>
  );
}
