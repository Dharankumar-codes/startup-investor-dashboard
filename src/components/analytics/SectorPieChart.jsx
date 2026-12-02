import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { getSectorDistribution } from '../../utils/calculations';

const SECTOR_COLORS = ['#10b981', '#6366f1', '#0ea5e9', '#f59e0b', '#ec4899'];

export default function SectorPieChart({ startups }) {
  const sectors = getSectorDistribution(startups).slice(0, 5);

  return (
    <div className="saas-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white">Sector Allocation</h3>
          <p className="text-xs text-slate-400">Capital distribution across tech domains</p>
        </div>
        <span className="text-[11px] font-semibold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
          {sectors.length} Sectors
        </span>
      </div>

      {sectors.length === 0 ? (
        <div className="h-52 flex items-center justify-center text-xs text-slate-400">
          No sector data available.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sectors}
                  dataKey="amountMillions"
                  nameKey="sector"
                  cx="50%"
                  cy="50%"
                  innerRadius={44}
                  outerRadius={70}
                  paddingAngle={2}
                >
                  {sectors.map((entry, idx) => (
                    <Cell
                      key={entry.sector}
                      fill={SECTOR_COLORS[idx % SECTOR_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, _name, item) => [
                    `$${value}M (${item.payload.percentage}%)`,
                    item.payload.sector,
                  ]}
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '6px',
                    fontSize: '12px',
                    color: '#f8fafc',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 border-t border-slate-800 pt-3">
            {sectors.map((item, idx) => (
              <div
                key={item.sector}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-xs shrink-0"
                    style={{
                      backgroundColor: SECTOR_COLORS[idx % SECTOR_COLORS.length],
                    }}
                  />
                  <span className="text-slate-300 truncate">{item.sector}</span>
                </div>
                <div className="tabular-nums flex items-center gap-2 shrink-0">
                  <span className="text-white font-bold">{item.formattedAmount}</span>
                  <span className="text-slate-400 text-[11px]">
                    ({item.percentage}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
