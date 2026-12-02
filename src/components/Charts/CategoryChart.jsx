import { FiPieChart } from 'react-icons/fi';

export default function CategoryChart({ startups }) {
  // Aggregate startups count & total funding by category
  const categoryStats = startups.reduce((acc, curr) => {
    if (!acc[curr.category]) {
      acc[curr.category] = { count: 0, funding: 0 };
    }
    acc[curr.category].count += 1;
    acc[curr.category].funding += curr.fundingValue;
    return acc;
  }, {});

  const sortedCategories = Object.entries(categoryStats)
    .map(([category, data]) => ({
      category,
      count: data.count,
      funding: data.funding,
      formattedFunding: `$${(data.funding / 1000000).toFixed(1)}M`
    }))
    .sort((a, b) => b.funding - a.funding);

  const maxFunding = Math.max(...sortedCategories.map(c => c.funding), 1);

  const categoryColors = [
    'from-emerald-500 to-teal-400',
    'from-blue-500 to-cyan-400',
    'from-purple-500 to-indigo-400',
    'from-amber-500 to-yellow-400',
    'from-pink-500 to-rose-400',
    'from-teal-500 to-emerald-400',
    'from-cyan-500 to-blue-400',
  ];

  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <FiPieChart className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Sector Capital Distribution</h3>
            <p className="text-xs text-slate-400">Total capital deployed across primary technology categories</p>
          </div>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-slate-900 text-purple-400 font-semibold border border-slate-800">
          {sortedCategories.length} Sectors
        </span>
      </div>

      <div className="space-y-4">
        {sortedCategories.map((item, index) => {
          const percentage = Math.round((item.funding / maxFunding) * 100);
          const color = categoryColors[index % categoryColors.length];

          return (
            <div key={item.category} className="space-y-1.5 group">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-200 group-hover:text-emerald-400 transition-colors flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  {item.category}
                </span>
                <div className="flex items-center gap-3 text-slate-400">
                  <span className="text-slate-300 font-bold">{item.formattedFunding}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                    {item.count} startup{item.count !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              {/* Progress Bar Container */}
              <div className="w-full h-3 rounded-full bg-slate-900 border border-slate-800/80 overflow-hidden p-0.5">
                <div 
                  className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-700 ease-out shadow-sm`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
