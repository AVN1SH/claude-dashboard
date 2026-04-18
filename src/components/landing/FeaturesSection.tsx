import { motion } from 'framer-motion';
import { Upload, FolderOpen, FileText, Download, BarChart3, Zap, Brain, Shield, Globe } from 'lucide-react';

const BENTO_ITEMS = [
  {
    id: 1, col: 'col-span-2', row: 'row-span-1',
    icon: Brain, color: 'indigo',
    title: 'AI-Powered Extraction',
    description: 'Our AI reads PDFs, images, and CSVs to extract vendor names, amounts, dates, and categories with 98%+ accuracy.',
    gradient: 'from-indigo-600/20 to-purple-600/10',
    border: 'border-indigo-500/20',
  },
  {
    id: 2, col: 'col-span-1', row: 'row-span-1',
    icon: FolderOpen, color: 'cyan',
    title: 'Google Drive Sync',
    description: 'Connect your Drive folder and auto-process new invoices as they arrive.',
    gradient: 'from-cyan-600/20 to-blue-600/10',
    border: 'border-cyan-500/20',
  },
  {
    id: 3, col: 'col-span-1', row: 'row-span-1',
    icon: Download, color: 'emerald',
    title: 'Excel Export',
    description: 'One-click export to perfectly formatted .xlsx files ready for Tally, QuickBooks, SAP.',
    gradient: 'from-emerald-600/20 to-green-600/10',
    border: 'border-emerald-500/20',
  },
  {
    id: 4, col: 'col-span-1', row: 'row-span-1',
    icon: Zap, color: 'yellow',
    title: 'Multi-File Automation',
    description: 'Upload ZIP archives with hundreds of invoices. Process them all in one click.',
    gradient: 'from-yellow-600/20 to-orange-600/10',
    border: 'border-yellow-500/20',
  },
  {
    id: 5, col: 'col-span-1', row: 'row-span-1',
    icon: BarChart3, color: 'pink',
    title: 'Smart Analytics',
    description: 'Visual dashboards showing spending trends, category breakdowns, and anomalies.',
    gradient: 'from-pink-600/20 to-rose-600/10',
    border: 'border-pink-500/20',
  },
  {
    id: 6, col: 'col-span-1', row: 'row-span-1',
    icon: FileText, color: 'violet',
    title: 'Manual Entry Form',
    description: 'Quickly add expenses via a smart form with auto-suggestions and validation.',
    gradient: 'from-violet-600/20 to-purple-600/10',
    border: 'border-violet-500/20',
  },
  {
    id: 7, col: 'col-span-1', row: 'row-span-1',
    icon: Shield, color: 'teal',
    title: 'Bank-Level Security',
    description: 'End-to-end encryption, SOC 2 compliance, and zero data retention policies.',
    gradient: 'from-teal-600/20 to-cyan-600/10',
    border: 'border-teal-500/20',
  },
  {
    id: 8, col: 'col-span-1', row: 'row-span-1',
    icon: Globe, color: 'blue',
    title: 'Multi-Currency',
    description: 'Handles 150+ currencies with real-time conversion rates built in.',
    gradient: 'from-blue-600/20 to-indigo-600/10',
    border: 'border-blue-500/20',
  },
  {
    id: 9, col: 'col-span-1', row: 'row-span-1',
    icon: Upload, color: 'orange',
    title: 'Any Format',
    description: 'PDF, PNG, JPG, HEIC, CSV, XLSX — we process them all seamlessly.',
    gradient: 'from-orange-600/20 to-red-600/10',
    border: 'border-orange-500/20',
  },
];

const colorMap: Record<string, string> = {
  indigo: 'text-indigo-400 bg-indigo-500/10',
  cyan: 'text-cyan-400 bg-cyan-500/10',
  emerald: 'text-emerald-400 bg-emerald-500/10',
  yellow: 'text-yellow-400 bg-yellow-500/10',
  pink: 'text-pink-400 bg-pink-500/10',
  violet: 'text-violet-400 bg-violet-500/10',
  teal: 'text-teal-400 bg-teal-500/10',
  blue: 'text-blue-400 bg-blue-500/10',
  orange: 'text-orange-400 bg-orange-500/10',
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3 block">Features</span>
        <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
          Everything you need to
          <br />
          <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">manage expenses</span>
        </h2>
        <p className="text-white/50 max-w-xl mx-auto">
          From invoice upload to Excel export, ExpenseAI handles the entire workflow so your team can focus on what matters.
        </p>
      </motion.div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {BENTO_ITEMS.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className={`${
                item.id === 1 ? 'sm:col-span-2 lg:col-span-2' : ''
              } relative bg-gradient-to-br ${item.gradient} border ${item.border} rounded-2xl p-6 cursor-default group overflow-hidden`}
            >
              <div className="absolute inset-0 bg-[#0d0e1d]/60 rounded-2xl" />
              <div className="relative z-10">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${colorMap[item.color]}`}>
                  <Icon size={20} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.description}</p>
              </div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/[0.02] group-hover:bg-white/[0.04] transition-all duration-500" />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
