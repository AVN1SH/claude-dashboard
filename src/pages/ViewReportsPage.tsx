import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileSpreadsheet, Download, Eye, Clock, CheckCircle, Loader2,
  AlertCircle, Search, Filter, Calendar, TrendingUp, RefreshCw
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { setActiveReport } from '../store/expenseSlice';
import { setReportDetailOpen as uiSetReportDetailOpen, showNotification } from '../store/uiSlice';
import { downloadReport } from '../api/expenseApi';
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell
} from 'recharts';
import type { Report } from '../types';

const STATUS_CONFIG = {
  ready: { icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10', label: 'Ready' },
  processing: { icon: Loader2, color: 'text-indigo-400', bg: 'bg-indigo-500/10', label: 'Processing' },
  error: { icon: AlertCircle, color: 'text-red-400', bg: 'bg-red-500/10', label: 'Error' },
};

const COLORS = ['#6366f1', '#22d3ee', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

function ReportCard({ report, index }: { report: Report; index: number }) {
  const dispatch = useAppDispatch();
  const [downloading, setDownloading] = useState(false);
  const status = STATUS_CONFIG[report.status];
  const StatusIcon = status.icon;

  const handleView = () => {
    dispatch(setActiveReport(report));
    dispatch(uiSetReportDetailOpen(true));
  };

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloading(true);
    try {
      await downloadReport(report.id, report.name);
      dispatch(showNotification({ type: 'success', message: 'Report downloaded!' }));
    } catch {
      dispatch(showNotification({ type: 'info', message: 'Connect backend to enable downloads.' }));
    } finally {
      setDownloading(false);
    }
  };

  // Mini chart data
  const chartData = report.expenses.reduce((acc, exp) => {
    const existing = acc.find(a => a.category === exp.category);
    if (existing) existing.amount += exp.amount;
    else acc.push({ category: exp.category.substring(0, 8), amount: exp.amount });
    return acc;
  }, [] as { category: string; amount: number }[]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -2 }}
      className="bg-[#0d0e1d] border border-white/5 hover:border-white/10 rounded-2xl p-5 cursor-pointer transition-all group"
      onClick={handleView}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <FileSpreadsheet size={18} className="text-emerald-400" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm">{report.name}</h3>
            <div className="flex items-center gap-1 text-white/30 text-xs mt-0.5">
              <Calendar size={10} />
              {new Date(report.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
        <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-md ${status.bg} ${status.color}`}>
          <StatusIcon size={11} className={report.status === 'processing' ? 'animate-spin' : ''} />
          {status.label}
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-white/[0.03] rounded-lg p-2">
          <p className="text-white/30 text-xs">Total</p>
          <p className="text-emerald-400 font-bold text-sm">
            {report.currency} {report.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 0 })}
          </p>
        </div>
        <div className="bg-white/[0.03] rounded-lg p-2">
          <p className="text-white/30 text-xs">Items</p>
          <p className="text-white font-bold text-sm">{report.expenses.length}</p>
        </div>
        <div className="bg-white/[0.03] rounded-lg p-2">
          <p className="text-white/30 text-xs">Files</p>
          <p className="text-white font-bold text-sm">{report.fileCount || 1}</p>
        </div>
      </div>

      {/* Mini chart */}
      {chartData.length > 0 && (
        <div className="h-20 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="category" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Bar dataKey="amount" radius={[3, 3, 0, 0]}>
                {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={handleView}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs rounded-lg transition-all"
        >
          <Eye size={13} /> View Details
        </button>
        <button
          onClick={handleDownload}
          disabled={downloading || report.status !== 'ready'}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 text-xs rounded-lg transition-all disabled:opacity-40"
        >
          {downloading ? <Loader2 size={13} className="animate-spin" /> : <Download size={13} />}
          Download
        </button>
      </div>
    </motion.div>
  );
}

export default function ViewReportsPage() {
  const reports = useAppSelector(s => s.expenses.reports);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'ready' | 'processing'>('all');

  const filtered = reports.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || r.status === filter;
    return matchSearch && matchFilter;
  });

  const totalAmount = reports.filter(r => r.status === 'ready').reduce((s, r) => s + r.totalAmount, 0);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-black text-white mb-1">View Reports</h2>
            <p className="text-white/40 text-sm">Browse, analyze, and download your processed expense reports</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white/60 rounded-xl text-sm transition-all">
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Reports', value: reports.length.toString(), icon: FileSpreadsheet, color: 'indigo' },
            { label: 'Ready', value: reports.filter(r => r.status === 'ready').length.toString(), icon: CheckCircle, color: 'emerald' },
            { label: 'Processing', value: reports.filter(r => r.status === 'processing').length.toString(), icon: Clock, color: 'cyan' },
            { label: 'Total Value', value: `$${(totalAmount / 1000).toFixed(1)}k`, icon: TrendingUp, color: 'purple' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className={`bg-${ color }-500/5 border border-${ color }-500/10 rounded-2xl p-4`}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-white/40 text-xs">{label}</p>
                <Icon size={14} className={`text-${ color }-400`} />
              </div>
              <p className={`text-${ color }-400 font-black text-2xl`}>{value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2 flex-1">
            <Search size={14} className="text-white/30" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search reports..."
              className="bg-transparent text-white text-sm outline-none placeholder-white/20 flex-1"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-white/30" />
            {(['all', 'ready', 'processing'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all capitalize ${
                  filter === f ? 'bg-indigo-600 text-white' : 'bg-white/5 text-white/40 hover:bg-white/10'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Reports grid */}
        <AnimatePresence>
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <FileSpreadsheet size={48} className="mx-auto text-white/10 mb-4" />
              <p className="text-white/30">No reports found</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((report, i) => (
                <ReportCard key={report.id} report={report} index={i} />
              ))}
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
