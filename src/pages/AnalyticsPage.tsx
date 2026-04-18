import { motion } from 'framer-motion';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Area, AreaChart
} from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Calendar, Award } from 'lucide-react';
import { useAppSelector } from '../hooks/useAppDispatch';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1a1b2e] border border-white/10 rounded-xl p-3 shadow-xl">
        <p className="text-white/60 text-xs mb-1">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} className="text-white font-semibold text-sm">
            {p.name}: <span style={{ color: p.color }}>${p.value?.toLocaleString()}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  if (percent < 0.05) return null;
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function AnalyticsPage() {
  const analytics = useAppSelector(s => s.expenses.analytics);

  if (!analytics) return (
    <div className="flex items-center justify-center h-full">
      <p className="text-white/40">Loading analytics...</p>
    </div>
  );

  const kpis = [
    {
      label: 'Total Expenses', value: `$${analytics.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      sub: `${analytics.totalExpenses} transactions`, icon: DollarSign, color: 'indigo', trend: '+12.3%'
    },
    {
      label: 'Average per Transaction', value: `$${analytics.avgAmount.toFixed(2)}`,
      sub: 'Per expense item', icon: TrendingUp, color: 'cyan', trend: '-3.1%'
    },
    {
      label: 'Top Category', value: analytics.topCategory,
      sub: 'Highest spend', icon: Award, color: 'emerald', trend: '33.7%'
    },
    {
      label: 'This Month', value: `$${analytics.monthlyTrend[analytics.monthlyTrend.length - 1]?.amount.toLocaleString()}`,
      sub: 'vs last month', icon: Calendar, color: 'purple', trend: '+8.2%'
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8">
          <h2 className="text-2xl font-black text-white mb-1">Analytics</h2>
          <p className="text-white/40 text-sm">Deep insights into your expense patterns and trends</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map((kpi, i) => {
            const Icon = kpi.icon;
            const positive = kpi.trend.startsWith('+');
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`bg-${ kpi.color }-500/5 border border-${ kpi.color }-500/10 rounded-2xl p-4`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-8 h-8 rounded-lg bg-${ kpi.color }-500/10 flex items-center justify-center`}>
                    <Icon size={15} className={`text-${ kpi.color }-400`} />
                  </div>
                  <span className={`text-xs font-medium flex items-center gap-0.5 ${ positive ? 'text-emerald-400' : 'text-red-400' }`}>
                    {positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                    {kpi.trend}
                  </span>
                </div>
                <p className={`text-${ kpi.color }-400 font-black text-lg leading-tight mb-0.5`}>{kpi.value}</p>
                <p className="text-white/30 text-xs">{kpi.label}</p>
                <p className="text-white/20 text-xs">{kpi.sub}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Charts grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
          {/* Monthly trend - large */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 bg-[#0d0e1d] border border-white/5 rounded-2xl p-5"
          >
            <h3 className="text-white font-bold mb-1">Monthly Spending Trend</h3>
            <p className="text-white/40 text-xs mb-5">Total expenses over the last 6 months</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics.monthlyTrend}>
                  <defs>
                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="amount" name="Amount" stroke="#6366f1" strokeWidth={2} fill="url(#colorAmount)" dot={{ fill: '#6366f1', r: 4 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Pie chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 bg-[#0d0e1d] border border-white/5 rounded-2xl p-5"
          >
            <h3 className="text-white font-bold mb-1">By Category</h3>
            <p className="text-white/40 text-xs mb-4">Expense distribution</p>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analytics.categoryBreakdown}
                    cx="50%" cy="50%"
                    innerRadius={45} outerRadius={75}
                    dataKey="amount"
                    labelLine={false}
                    label={renderCustomizedLabel}
                  >
                    {analytics.categoryBreakdown.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Category breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bar chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="bg-[#0d0e1d] border border-white/5 rounded-2xl p-5"
          >
            <h3 className="text-white font-bold mb-1">Category Breakdown</h3>
            <p className="text-white/40 text-xs mb-5">Amount spent per category</p>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.categoryBreakdown} layout="vertical" margin={{ left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                  <XAxis type="number" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
                  <YAxis type="category" dataKey="category" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} axisLine={false} tickLine={false} width={90} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="amount" name="Amount" radius={[0, 4, 4, 0]}>
                    {analytics.categoryBreakdown.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Category list */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#0d0e1d] border border-white/5 rounded-2xl p-5"
          >
            <h3 className="text-white font-bold mb-1">Category Details</h3>
            <p className="text-white/40 text-xs mb-4">Percentage and count per category</p>
            <div className="space-y-3">
              {analytics.categoryBreakdown.map((cat) => (
                <div key={cat.category}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                      <span className="text-white/70 text-sm">{cat.category}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-white/40 text-xs">{cat.count} items</span>
                      <span className="text-white font-semibold text-sm">${cat.amount.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${cat.percentage}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recent expenses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-6 bg-[#0d0e1d] border border-white/5 rounded-2xl p-5"
        >
          <h3 className="text-white font-bold mb-4">Recent Expenses</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-white/30 text-xs border-b border-white/5">
                  <th className="text-left pb-3 font-medium">Vendor</th>
                  <th className="text-left pb-3 font-medium">Category</th>
                  <th className="text-left pb-3 font-medium">Date</th>
                  <th className="text-right pb-3 font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                {analytics.recentExpenses.map((exp, i) => (
                  <motion.tr
                    key={exp.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-xs">💳</div>
                        <span className="text-white text-sm font-medium">{exp.vendor}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <span className="text-xs px-2 py-1 rounded-md bg-indigo-500/10 text-indigo-400">{exp.category}</span>
                    </td>
                    <td className="py-3 text-white/40 text-sm">{exp.date}</td>
                    <td className="py-3 text-right">
                      <span className="text-emerald-400 font-semibold text-sm">
                        {exp.currency} {exp.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
