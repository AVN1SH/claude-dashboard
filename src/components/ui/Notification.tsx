import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { clearNotification } from '../../store/uiSlice';

export default function Notification() {
  const dispatch = useAppDispatch();
  const notification = useAppSelector(s => s.ui.notification);

  useEffect(() => {
    if (notification) {
      const t = setTimeout(() => dispatch(clearNotification()), 4000);
      return () => clearTimeout(t);
    }
  }, [notification, dispatch]);

  const icons = { success: CheckCircle, error: XCircle, info: Info };
  const colors = {
    success: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
    error: 'border-red-500/40 bg-red-500/10 text-red-400',
    info: 'border-blue-500/40 bg-blue-500/10 text-blue-400',
  };

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          className={`fixed top-6 right-6 z-[9999] flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-xl shadow-2xl ${
            colors[notification.type]
          }`}
        >
          {(() => { const Icon = icons[notification.type]; return <Icon size={18} />; })()}
          <span className="text-sm font-medium">{notification.message}</span>
          <button onClick={() => dispatch(clearNotification())} className="ml-2 opacity-60 hover:opacity-100">
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
