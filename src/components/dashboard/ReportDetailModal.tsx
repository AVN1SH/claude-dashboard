import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileSpreadsheet, Calendar, Loader2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { setReportDetailOpen } from '../../store/uiSlice';
import { showNotification } from '../../store/uiSlice';
import { downloadReport } from '../../api/expenseApi';
import { useState } from 'react';

const categoryColors: Record<string, string> = {
  'Cloud Services': 'bg-indigo-500/20 text-indigo-400',
  'Travel': 'bg-cyan-500/20 text-cyan-400',
  'Software': 'bg-emerald-500/20 text-emerald-400',
  'Office Supplies': 'bg-yellow-500/20 text-yellow-400',
  'Marketing': 'bg-pink-500/20 text-pink-400',
  'Other': 'bg-purple-500/20 text-purple-400',
  'Meals & Entertainment': 'bg-orange-500/20 text-orange-400',
  'Professional Services': 'bg-teal-500/20 text-teal-400',
  'Utilities': 'bg-blue-500/20 text-blue-400',
};

export default function ReportDetailModal() {
  const dispatch = useAppDispatch();
  const open = useAppSelector(s => s.ui.reportDetailOpen);
  const report = useAppSelector(s => s.expenses.activeReport);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!report) return;
    setDownloading(true);
    try {
      await downloadReport(report.id, report.name);
      dispatch(showNotification({ type: 'success', message: 'Report downloaded successfully!' }));
    } catch {
      dispatch(showNotification({ type: 'info', message: 'Connect backend to enable downloads.' }));
    } finally {
      setDownloading(false);
    }
  };

  if (!report) return null;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[6000]"
            onClick={() => dispatch(setReportDetailOpen(false))}
          />
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-xl bg-[#0d0e1d] border-l border-white/10 z-[6001] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <FileSpreadsheet size={18} className="text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-white font-bold">{report.name}</h3>
                  <div className="flex items-center gap-2 text-white/40 text-xs">
                    <Calendar size={11} />
                    {new Date(report.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                </div>
              </div>
              <button onClick={() => dispatch(setReportDetailOpen(false))} className="text-white/40 hover:text-white/70 transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 p-6 border-b border-white/5">
              {[
                { label: 'Total Amount', value: `${report.currency} ${report.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, color: 'emerald' },
                { label: 'Transactions', value: report.expenses.length.toString(), color: 'indigo' },
                { label: 'Files', value: (report.fileCount || 1).toString(), color: 'cyan' },
              ].map(({ label, value, color }) => (
                <div key={label} className="bg-white/[0.03] rounded-xl p-3 border border-white/5">
                  <p className="text-white/40 text-xs mb-1">{label}</p>
                  <p className={`text-${ color }-400 font-bold text-sm`}>{value}</p>
                </div>
              ))}
            </div>

            {/* Expenses table */}
            <div className="flex-1 overflow-y-auto p-6">
              <h4 className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3">Expense Items</h4>
              {report.expenses.length === 0 ? (
                <div className="text-center py-12 text-white/30">
                  <FileSpreadsheet size={32} className="mx-auto mb-3 opacity-30" />
                  <p className="text-sm">No expense items yet</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {report.expenses.map((expense) => (
                    <motion.div
                      key={expense.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-between p-3 bg-white/[0.03] border border-white/5 rounded-xl hover:border-white/10 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-sm">
                          💳
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{expense.vendor}</p>
                          <p className="text-white/40 text-xs">{expense.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs px-2 py-1 rounded-md ${ categoryColors[expense.category] || 'bg-white/10 text-white/50' }`}>
                          {expense.category}
                        </span>
                        <span className="text-white font-semibold text-sm">
                          {expense.currency} {expense.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Download */}
            <div className="p-6 border-t border-white/5">
              <button
                onClick={handleDownload}
                disabled={downloading || report.status !== 'ready'}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all"
              >
                {downloading ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
                {downloading ? 'Downloading...' : 'Download Excel (.xlsx)'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
