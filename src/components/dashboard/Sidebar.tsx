import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
  Zap, Upload, BarChart3, PieChart, Archive,
  ChevronLeft, ChevronRight, HelpCircle, LogOut, User
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { toggleSidebar, startTour } from '../../store/uiSlice';
import { logout } from '../../store/authSlice';
import { useState } from 'react';
import LoginModal from '../ui/LoginModal';

const NAV_ITEMS = [
  { path: '/dashboard/process', icon: Upload, label: 'Process Expenses', color: 'indigo' },
  { path: '/dashboard/reports', icon: BarChart3, label: 'View Reports', color: 'cyan' },
  { path: '/dashboard/analytics', icon: PieChart, label: 'Analytics', color: 'emerald' },
  { path: '/dashboard/automation', icon: Archive, label: 'Multi-File Automation', color: 'purple' },
];

const colorActive: Record<string, string> = {
  indigo: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
  cyan: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
  emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  purple: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
};

const colorIcon: Record<string, string> = {
  indigo: 'text-indigo-400',
  cyan: 'text-cyan-400',
  emerald: 'text-emerald-400',
  purple: 'text-purple-400',
};

export default function Sidebar() {
  const dispatch = useAppDispatch();
  const collapsed = useAppSelector(s => s.ui.sidebarCollapsed);
  const user = useAppSelector(s => s.auth.user);
  const location = useLocation();
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <>
      <motion.aside
        animate={{ width: collapsed ? 72 : 240 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative h-screen bg-[#0d0e1d] border-r border-white/5 flex flex-col shrink-0 overflow-hidden z-30"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 h-16 border-b border-white/5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
            <Zap size={16} className="text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-bold text-white text-base whitespace-nowrap"
              >
                ExpenseAI
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                title={collapsed ? item.label : undefined}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all duration-200 group ${
                  active
                    ? `${colorActive[item.color]} border-opacity-100`
                    : 'border-transparent text-white/40 hover:text-white/70 hover:bg-white/5'
                }`}
              >
                <Icon size={18} className={`shrink-0 ${ active ? colorIcon[item.color] : '' }`} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="text-sm font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div className="px-2 py-4 border-t border-white/5 space-y-1">
          <button
            onClick={() => dispatch(startTour())}
            title={collapsed ? 'Guide Tour' : undefined}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border border-transparent text-white/40 hover:text-white/70 hover:bg-white/5 transition-all"
          >
            <HelpCircle size={18} className="shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="text-sm whitespace-nowrap">Guide Tour</motion.span>
              )}
            </AnimatePresence>
          </button>

          {user ? (
            <button
              onClick={() => dispatch(logout())}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border border-transparent text-white/40 hover:text-red-400 hover:bg-red-500/5 transition-all"
            >
              <LogOut size={18} className="shrink-0" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="text-sm whitespace-nowrap">Sign Out</motion.span>
                )}
              </AnimatePresence>
            </button>
          ) : (
            <button
              onClick={() => setLoginOpen(true)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border border-transparent text-white/40 hover:text-indigo-400 hover:bg-indigo-500/5 transition-all"
            >
              <User size={18} className="shrink-0" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="text-sm whitespace-nowrap">Sign In</motion.span>
                )}
              </AnimatePresence>
            </button>
          )}

          {/* User avatar */}
          {user && (
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="w-7 h-7 rounded-full bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center shrink-0">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
                ) : (
                  <span className="text-xs text-indigo-400 font-bold">{user.name?.[0]}</span>
                )}
              </div>
              <AnimatePresence>
                {!collapsed && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <p className="text-white text-xs font-medium whitespace-nowrap truncate max-w-[130px]">{user.name}</p>
                    <p className="text-white/40 text-xs whitespace-nowrap truncate max-w-[130px]">{user.email}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-[#1a1b2e] border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all z-10"
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </motion.aside>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
