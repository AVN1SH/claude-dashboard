import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Zap } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0b14] via-[#0d0e1f] to-[#0a0b14]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-sm font-medium mb-8"
        >
          <Sparkles size={14} />
          AI-Powered Expense Intelligence
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6"
        >
          Turn Invoices Into
          <br />
          <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Perfect Reports
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Upload invoices, connect Google Drive, or enter expenses manually.
          Our AI extracts, categorizes, and exports to Excel — ready for Tally, QuickBooks, and more.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            to="/dashboard"
            className="group flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all hover:shadow-2xl hover:shadow-indigo-500/30 hover:-translate-y-0.5"
          >
            Start Free Trial
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#how-it-works"
            className="flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white/80 font-semibold rounded-xl border border-white/10 transition-all"
          >
            See How It Works
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6 text-white/30 text-sm"
        >
          {[
            { icon: <Shield size={14} />, label: 'SOC 2 Compliant' },
            { icon: <Zap size={14} />, label: '99.9% Uptime' },
            { icon: <Sparkles size={14} />, label: 'AI Accuracy 98%+' },
          ].map(({ icon, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              {icon} {label}
            </div>
          ))}
        </motion.div>

        {/* Dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b14] via-transparent to-transparent z-10 pointer-events-none" style={{ top: '60%' }} />
          <div className="relative rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-indigo-500/10">
            <div className="bg-[#13141f] p-3 border-b border-white/5 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-white/5 rounded-md px-3 py-1 text-white/30 text-xs text-center">app.expenseai.io/dashboard</div>
              </div>
            </div>
            <div className="bg-[#0d0e1d] p-6 grid grid-cols-4 gap-4 min-h-[280px]">
              {/* Sidebar preview */}
              <div className="col-span-1 bg-[#13141f] rounded-xl p-3 space-y-2">
                {['Process', 'Reports', 'Analytics', 'Automation'].map((item, i) => (
                  <div key={item} className={`flex items-center gap-2 px-2 py-2 rounded-lg text-xs ${
                    i === 0 ? 'bg-indigo-600/20 text-indigo-400' : 'text-white/30'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${ i === 0 ? 'bg-indigo-400' : 'bg-white/20' }`} />
                    {item}
                  </div>
                ))}
              </div>
              {/* Main content preview */}
              <div className="col-span-3 space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Total Processed', val: '$12,450', color: 'indigo' },
                    { label: 'This Month', val: '$3,200', color: 'cyan' },
                    { label: 'Reports Ready', val: '14', color: 'emerald' },
                  ].map(({ label, val, color }) => (
                    <div key={label} className="bg-[#13141f] rounded-xl p-3">
                      <p className="text-white/30 text-xs mb-1">{label}</p>
                      <p className={`text-${ color }-400 font-bold text-lg`}>{val}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-[#13141f] rounded-xl p-4 flex items-end gap-2 h-32">
                  {[40, 65, 45, 80, 60, 90].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-indigo-600 to-indigo-400 opacity-70" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
