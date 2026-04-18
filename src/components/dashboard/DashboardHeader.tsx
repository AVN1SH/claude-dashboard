import { motion } from 'framer-motion';
import { Bell, Search, Menu } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { toggleSidebar } from '../../store/uiSlice';
import { useLocation } from 'react-router-dom';

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  '/dashboard/process': { title: 'Process Expenses', subtitle: 'Upload and extract data from your invoices' },
  '/dashboard/reports': { title: 'View Reports', subtitle: 'Browse and download your generated reports' },
  '/dashboard/analytics': { title: 'Analytics', subtitle: 'Visualize your expense patterns and trends' },
  '/dashboard/automation': { title: 'Multi-File Automation', subtitle: 'Batch process multiple files at once' },
  '/dashboard': { title: 'Dashboard', subtitle: 'Welcome to ExpenseAI' },
};

export default function DashboardHeader() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(s => s.auth.user);
  const location = useLocation();
  const pageInfo = PAGE_TITLES[location.pathname] || PAGE_TITLES['/dashboard'];

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-16 bg-[#0a0b14]/80 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-4 sm:px-6 shrink-0 sticky top-0 z-20"
    >
      <div className="flex items-center gap-4">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="text-white/40 hover:text-white/70 transition-colors lg:hidden"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-white font-bold text-base leading-tight">{pageInfo.title}</h1>
          <p className="text-white/40 text-xs hidden sm:block">{pageInfo.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5">
          <Search size={14} className="text-white/30" />
          <input
            placeholder="Search expenses..."
            className="bg-transparent text-white/60 text-sm outline-none placeholder-white/20 w-40"
          />
        </div>
        <button className="relative w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white/80 transition-colors">
          <Bell size={15} />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-indigo-500" />
        </button>
        {user && (
          <div className="w-8 h-8 rounded-full bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center">
            {user.avatar ? (
              <img src={user.avatar} className="w-full h-full rounded-full object-cover" alt={user.name} />
            ) : (
              <span className="text-xs text-indigo-400 font-bold">{user.name?.[0]}</span>
            )}
          </div>
        )}
      </div>
    </motion.header>
  );
}
