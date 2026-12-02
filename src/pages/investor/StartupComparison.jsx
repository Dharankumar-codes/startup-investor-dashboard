import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FiArrowRight, FiColumns, FiCompass, FiPlus, FiTrash2, FiX } from 'react-icons/fi';
import { useAppData } from '../../context/AppDataContext';

const METRIC_ROWS = [
  { label: 'Sector', key: 'category' },
  { label: 'Funding Stage', key: 'stage' },
  { label: 'Status', key: 'status' },
  { label: 'Post-Money Valuation', key: 'valuation', tabular: true },
  { label: 'Total Funding Raised', key: 'funding', tabular: true },
  { label: 'ARR Run-Rate', key: 'revenue', tabular: true, highlight: 'text-emerald-400' },
  { label: 'YoY Growth', key: 'growth', tabular: true, highlight: 'text-indigo-400' },
  { label: 'Monthly Burn Rate', key: 'burnRate', tabular: true },
  { label: 'Investor Rating', key: 'rating', tabular: true },
  { label: 'Team Size', key: 'employees', tabular: true, suffix: ' employees' },
  { label: 'Founded', key: 'founded', tabular: true },
  { label: 'Headquarters', key: 'location' },
];

export default function StartupComparison() {
  const {
    startups,
    comparedStartupIds,
    toggleCompareStartup,
    clearComparedStartups,
  } = useAppData();

  const comparedStartups = startups.filter((s) =>
    comparedStartupIds.includes(s.id)
  );
  const availableToAdd = startups.filter(
    (s) => !comparedStartupIds.includes(s.id)
  );

  const chartData = comparedStartups.map((s) => ({
    name: s.name.length > 16 ? `${s.name.slice(0, 15)}…` : s.name,
    fundingM: Number(((s.fundingValue || 0) / 1000000).toFixed(1)),
    revenueM: Number(((s.revenueValue || 0) / 1000000).toFixed(1)),
    valuationM: Number(((s.valuationValue || 0) / 1000000).toFixed(1)),
  }));

  const handleAddSelect = (event) => {
    const id = Number(event.target.value);
    if (!id) return;
    toggleCompareStartup(id);
    event.target.value = '';
  };

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
            <FiColumns className="w-3.5 h-3.5" />
            <span>Side-by-Side Due Diligence ({comparedStartups.length}/4)</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Startup Comparison Matrix
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Benchmark valuation, capital raised, ARR, and growth velocity across sample venture profiles.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {comparedStartups.length < 4 && availableToAdd.length > 0 && (
            <div className="relative">
              <FiPlus className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                aria-label="Add startup to comparison"
                defaultValue=""
                onChange={handleAddSelect}
                className="pl-8 pr-3 py-2 text-xs font-semibold saas-input cursor-pointer"
              >
                <option value="" disabled>
                  Add startup to compare...
                </option>
                {availableToAdd.map((s) => (
                  <option key={s.id} value={s.id} className="bg-slate-900 text-white">
                    {s.name} ({s.stage})
                  </option>
                ))}
              </select>
            </div>
          )}

          {comparedStartups.length > 0 && (
            <button
              type="button"
              onClick={clearComparedStartups}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-slate-900 hover:bg-rose-500/15 text-rose-400 border border-slate-800 text-xs font-semibold transition-colors"
            >
              <FiTrash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {comparedStartups.length === 0 ? (
        <div className="saas-card p-10 text-center max-w-lg mx-auto my-8 space-y-4">
          <div className="w-12 h-12 rounded-md bg-slate-950 border border-slate-800 flex items-center justify-center mx-auto text-indigo-400">
            <FiColumns className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-white">No Startups Selected</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Select up to 4 startups from the dropdown above or click the compare icon on any startup card in Explore to benchmark them side by side.
          </p>
          <Link
            to="/investor/explore"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors"
          >
            <FiCompass className="w-4 h-4" />
            <span>Browse Startups</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <>
          <section className="saas-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-white">
                  Capital & Valuation Benchmark ($M)
                </h2>
                <p className="text-xs text-slate-400">
                  Comparison of Valuation, Total Funding Raised, and Annual Recurring Revenue
                </p>
              </div>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 10, right: 16, left: -10, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#94a3b8', fontSize: 11 }}
                    axisLine={{ stroke: '#1e293b' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#94a3b8', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(val) => [`$${val}M`]}
                    cursor={{ fill: '#1e293b' }}
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '6px',
                      fontSize: '12px',
                      color: '#f8fafc',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar
                    dataKey="valuationM"
                    name="Valuation ($M)"
                    fill="#6366f1"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={36}
                  />
                  <Bar
                    dataKey="fundingM"
                    name="Funding Raised ($M)"
                    fill="#10b981"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={36}
                  />
                  <Bar
                    dataKey="revenueM"
                    name="ARR Revenue ($M)"
                    fill="#f59e0b"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={36}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="saas-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/70">
                    <th className="p-4 font-semibold uppercase tracking-wider text-slate-400 min-w-[140px]">
                      Metric
                    </th>
                    {comparedStartups.map((startup) => (
                      <th key={startup.id} className="p-4 min-w-[155px]">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/startup/${startup.id}`}
                            className="flex items-center gap-2.5 group"
                          >
                            <img
                              src={startup.logo}
                              alt={startup.name}
                              className="w-8 h-8 rounded object-cover border border-slate-800 shrink-0"
                            />
                            <div>
                              <span className="block text-sm font-bold text-white group-hover:text-emerald-400">
                                {startup.name}
                              </span>
                              <span className="block text-[11px] font-normal text-slate-400">
                                {startup.founder}
                              </span>
                            </div>
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleCompareStartup(startup.id)}
                            title={`Remove ${startup.name}`}
                            aria-label={`Remove ${startup.name} from comparison`}
                            className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-slate-800"
                          >
                            <FiX className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {METRIC_ROWS.map((row) => (
                    <tr key={row.key} className="hover:bg-slate-900/50">
                      <td className="p-4 font-semibold text-slate-400">
                        {row.label}
                      </td>
                      {comparedStartups.map((startup) => (
                        <td
                          key={`${startup.id}-${row.key}`}
                          className={`p-4 font-semibold ${
                            row.tabular ? 'tabular-nums' : ''
                          } ${row.highlight || 'text-slate-100'}`}
                        >
                          {startup[row.key] ?? '—'}
                          {row.suffix || ''}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
