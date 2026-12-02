import { useEffect } from 'react';
import { FiCheckCircle, FiAlertCircle, FiX } from 'react-icons/fi';

export default function Toast({ message, type = 'success', onClose, duration = 4000 }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300">
      <div className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl glass-card border shadow-2xl ${
        type === 'error'
          ? 'border-rose-500/40 text-rose-300 bg-rose-950/60'
          : 'border-emerald-500/40 text-emerald-300 bg-slate-900/90'
      }`}>
        {type === 'error' ? (
          <FiAlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
        ) : (
          <FiCheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
        )}
        <span className="text-xs font-bold">{message}</span>
        <button onClick={onClose} className="p-1 hover:text-white text-slate-400 ml-2">
          <FiX className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
