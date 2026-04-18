import { useEffect } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/dashboard/Sidebar';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import ManualEntryModal from '../components/dashboard/ManualEntryModal';
import ReportDetailModal from '../components/dashboard/ReportDetailModal';
import GuideTour from '../components/ui/GuideTour';
import Notification from '../components/ui/Notification';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { startTour } from '../store/uiSlice';

export default function DashboardLayout() {
  const dispatch = useAppDispatch();
  const tourCompleted = useAppSelector(s => s.ui.tourCompleted);
  const location = useLocation();

  // Auto-start tour on first visit
  useEffect(() => {
    if (!tourCompleted) {
      const t = setTimeout(() => dispatch(startTour()), 800);
      return () => clearTimeout(t);
    }
  }, []);

  // Redirect /dashboard to /dashboard/process
  if (location.pathname === '/dashboard') {
    return <Navigate to="/dashboard/process" replace />;
  }

  return (
    <div className="flex h-screen bg-[#0a0b14] overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardHeader />
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="flex-1 overflow-y-auto"
        >
          <Outlet />
        </motion.main>
      </div>

      {/* Modals & overlays */}
      <ManualEntryModal />
      <ReportDetailModal />
      <GuideTour />
      <Notification />
    </div>
  );
}
