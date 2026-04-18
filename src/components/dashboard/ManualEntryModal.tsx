import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, FileText, DollarSign, Calendar, Tag, AlignLeft, Hash } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { setManualFormOpen } from '../../store/uiSlice';
import { showNotification } from '../../store/uiSlice';
import { addReport } from '../../store/expenseSlice';
import { processManualEntry } from '../../api/expenseApi';
import type { ManualExpenseForm } from '../../types';

const CATEGORIES = [
  'Cloud Services', 'Travel', 'Software', 'Office Supplies',
  'Marketing', 'Utilities', 'Meals & Entertainment', 'Professional Services', 'Other'
];

const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'CAD', 'AUD', 'JPY', 'SGD'];

const INITIAL: ManualExpenseForm = {
  vendor: '', date: new Date().toISOString().split('T')[0],
  amount: '', currency: 'USD', category: 'Other',
  description: '', taxAmount: '', invoiceNumber: '',
};

export default function ManualEntryModal() {
  const dispatch = useAppDispatch();
  const open = useAppSelector(s => s.ui.manualFormOpen);
  const [form, setForm] = useState<ManualExpenseForm>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<ManualExpenseForm>>({});

  const validate = () => {
    const e: Partial<ManualExpenseForm> = {};
    if (!form.vendor.trim()) e.vendor = 'Vendor is required';
    if (!form.amount || isNaN(Number(form.amount))) e.amount = 'Valid amount required';
    if (!form.date) e.date = 'Date is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const result = await processManualEntry(form);
      if (result?.report) {
        dispatch(addReport(result.report));
      } else {
        // Simulate a report for demo
        dispatch(addReport({
          id: `rpt-${Date.now()}`,
          name: `Manual: ${form.vendor} - ${form.date}`,
          createdAt: new Date().toISOString(),
          status: 'ready',
          expenses: [{
            id: `e-${Date.now()}`,
            date: form.date,
            vendor: form.vendor,
            category: form.category,
            amount: parseFloat(form.amount),
            currency: form.currency,
            description: form.description,
            status: 'processed',
          }],
          totalAmount: parseFloat(form.amount),
          currency: form.currency,
          fileCount: 1,
        }));
      }
      dispatch(showNotification({ type: 'success', message: 'Expense added successfully!' }));
      dispatch(setManualFormOpen(false));
      setForm(INITIAL);
    } catch {
      dispatch(showNotification({ type: 'info', message: 'Backend not connected — expense saved locally.' }));
      dispatch(addReport({
        id: `rpt-${Date.now()}`,
        name: `Manual: ${form.vendor} - ${form.date}`,
        createdAt: new Date().toISOString(),
        status: 'ready',
        expenses: [{
          id: `e-${Date.now()}`,
          date: form.date, vendor: form.vendor, category: form.category,
          amount: parseFloat(form.amount), currency: form.currency,
          description: form.description, status: 'processed',
        }],
        totalAmount: parseFloat(form.amount),
        currency: form.currency, fileCount: 1,
      }));
      dispatch(setManualFormOpen(false));
      setForm(INITIAL);
    } finally {
      setLoading(false);
    }
  };

  const field = (key: keyof ManualExpenseForm, label: string, icon: React.ReactNode, type = 'text', placeholder = '') => (
    <div>
      <label className="block text-white/60 text-xs font-medium mb-1.5">{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">{icon}</span>
        <input
          type={type}
          value={form[key] as string}
          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
          placeholder={placeholder}
          className={`w-full bg-white/5 border ${
            errors[key] ? 'border-red-500/50' : 'border-white/10'
          } rounded-lg pl-9 pr-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 focus:bg-white/8 transition-all placeholder-white/20`}
        />
      </div>
      {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[6000]"
            onClick={() => dispatch(setManualFormOpen(false))}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 flex items-center justify-center z-[6001] p-4"
          >
            <div className="bg-[#13141f] border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <FileText size={16} className="text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">Manual Expense Entry</h3>
                    <p className="text-white/40 text-xs">Fill in the expense details below</p>
                  </div>
                </div>
                <button onClick={() => dispatch(setManualFormOpen(false))} className="text-white/40 hover:text-white/70 transition-colors">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {field('vendor', 'Vendor / Merchant', <FileText size={14} />, 'text', 'e.g. Amazon, Delta Airlines')}
                
                <div className="grid grid-cols-2 gap-4">
                  {field('date', 'Date', <Calendar size={14} />, 'date')}
                  <div>
                    <label className="block text-white/60 text-xs font-medium mb-1.5">Invoice #</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"><Hash size={14} /></span>
                      <input
                        value={form.invoiceNumber}
                        onChange={e => setForm(f => ({ ...f, invoiceNumber: e.target.value }))}
                        placeholder="INV-001"
                        className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-all placeholder-white/20"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {field('amount', 'Amount', <DollarSign size={14} />, 'number', '0.00')}
                  <div>
                    <label className="block text-white/60 text-xs font-medium mb-1.5">Currency</label>
                    <select
                      value={form.currency}
                      onChange={e => setForm(f => ({ ...f, currency: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-all"
                    >
                      {CURRENCIES.map(c => <option key={c} value={c} className="bg-[#13141f]">{c}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-white/60 text-xs font-medium mb-1.5">Category</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"><Tag size={14} /></span>
                    <select
                      value={form.category}
                      onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-all"
                    >
                      {CATEGORIES.map(c => <option key={c} value={c} className="bg-[#13141f]">{c}</option>)}
                    </select>
                  </div>
                </div>

                {field('taxAmount', 'Tax Amount (optional)', <DollarSign size={14} />, 'number', '0.00')}

                <div>
                  <label className="block text-white/60 text-xs font-medium mb-1.5">Description</label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-white/30"><AlignLeft size={14} /></span>
                    <textarea
                      value={form.description}
                      onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                      placeholder="Additional notes..."
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-white text-sm outline-none focus:border-indigo-500/50 transition-all placeholder-white/20 resize-none"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => dispatch(setManualFormOpen(false))}
                    className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white/70 rounded-xl text-sm font-medium transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-medium transition-all disabled:opacity-60"
                  >
                    {loading ? <Loader2 size={16} className="animate-spin" /> : null}
                    {loading ? 'Processing...' : 'Add Expense'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
