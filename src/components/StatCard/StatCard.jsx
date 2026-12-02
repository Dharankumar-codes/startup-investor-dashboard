import { FiArrowUpRight, FiArrowDownRight } from 'react-icons/fi';

export default function StatCard({ 
  title, 
  value, 
  change, 
  isPositive = true, 
  icon: Icon, 
  description,
  accentColor = "emerald" 
}) {

  const colorVariants = {
    emerald: {
      bg: "from-emerald-500/10 to-teal-500/5",
      border: "border-emerald-500/20",
      iconBg: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
      badge: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
    },
    blue: {
      bg: "from-blue-500/10 to-cyan-500/5",
      border: "border-blue-500/20",
      iconBg: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      badge: "text-blue-400 bg-blue-500/10 border-blue-500/20"
    },
    purple: {
      bg: "from-purple-500/10 to-pink-500/5",
      border: "border-purple-500/20",
      iconBg: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      badge: "text-purple-400 bg-purple-500/10 border-purple-500/20"
    },
    gold: {
      bg: "from-amber-500/10 to-yellow-500/5",
      border: "border-amber-500/20",
      iconBg: "bg-amber-500/20 text-amber-400 border-amber-500/30",
      badge: "text-amber-400 bg-amber-500/10 border-amber-500/20"
    }
  };

  const theme = colorVariants[accentColor] || colorVariants.emerald;

  return (
    <div className={`glass-card glass-card-hover rounded-2xl p-6 relative overflow-hidden bg-gradient-to-br ${theme.bg} border ${theme.border}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
            {title}
          </span>
          <h2 className="text-2xl lg:text-3xl font-extrabold text-white mt-1 tracking-tight">
            {value}
          </h2>
        </div>
        {Icon && (
          <div className={`p-3 rounded-2xl border shadow-md ${theme.iconBg}`}>
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-xs">
        {change && (
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-bold border ${theme.badge}`}>
            {isPositive ? <FiArrowUpRight className="w-3.5 h-3.5" /> : <FiArrowDownRight className="w-3.5 h-3.5" />}
            {change}
          </span>
        )}
        {description && (
          <span className="text-slate-400 text-[11px]">
            {description}
          </span>
        )}
      </div>
    </div>
  );
}
