import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { endTour, nextTourStep, prevTourStep } from '../../store/uiSlice';

const TOUR_STEPS = [
  {
    title: 'Welcome to ExpenseAI! 🎉',
    description: 'Your intelligent expense management platform. Let us walk you through the key features in just a minute.',
    icon: '✨',
  },
  {
    title: 'Process Expenses',
    description: 'Upload invoices from your computer, connect Google Drive to sync folders automatically, or enter expenses manually via our smart form.',
    icon: '📁',
  },
  {
    title: 'View Reports',
    description: 'All your processed expenses are compiled into downloadable Excel reports — perfectly formatted for Tally, QuickBooks, and more.',
    icon: '📊',
  },
  {
    title: 'Analytics Dashboard',
    description: 'Visualize spending patterns with interactive charts. Break down expenses by category, track trends over time, and spot anomalies.',
    icon: '📈',
  },
  {
    title: 'Multi-File Automation',
    description: 'Upload a ZIP archive or multiple files at once. Our AI processes each file individually and merges them into one clean report.',
    icon: '⚡',
  },
  {
    title: "You're all set!",
    description: 'Start by uploading your first invoice or connecting your Google Drive. Need help? Click the ? button anytime to restart this tour.',
    icon: '🚀',
  },
];

export default function GuideTour() {
  const dispatch = useAppDispatch();
  const { tourActive, tourStep } = useAppSelector(s => s.ui);
  const step = TOUR_STEPS[tourStep];
  const isLast = tourStep === TOUR_STEPS.length - 1;

  return (
    <AnimatePresence>
      {tourActive && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[8000]"
            onClick={() => dispatch(endTour())}
          />
          <motion.div
            key={tourStep}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 flex items-center justify-center z-[8001] p-4"
          >
            <div className="relative bg-[#13141f] border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl">
              <button
                onClick={() => dispatch(endTour())}
                className="absolute top-4 right-4 text-white/40 hover:text-white/80 transition-colors"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-3 mb-2">
                <Sparkles size={16} className="text-indigo-400" />
                <span className="text-xs text-indigo-400 font-semibold uppercase tracking-widest">Guide Tour</span>
              </div>

              <div className="text-5xl mb-4">{step.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">{step.description}</p>

              {/* Progress dots */}
              <div className="flex items-center gap-1.5 mb-6">
                {TOUR_STEPS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === tourStep ? 'w-6 bg-indigo-500' : 'w-1.5 bg-white/20'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => dispatch(endTour())}
                  className="text-white/40 hover:text-white/70 text-sm transition-colors"
                >
                  Skip tour
                </button>
                <div className="flex items-center gap-2">
                  {tourStep > 0 && (
                    <button
                      onClick={() => dispatch(prevTourStep())}
                      className="flex items-center gap-1 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 text-sm transition-all"
                    >
                      <ChevronLeft size={14} /> Back
                    </button>
                  )}
                  <button
                    onClick={() => isLast ? dispatch(endTour()) : dispatch(nextTourStep())}
                    className="flex items-center gap-1 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all"
                  >
                    {isLast ? 'Get Started' : 'Next'} <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
