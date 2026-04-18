import { motion } from 'framer-motion';
import { Upload, Brain, FileSpreadsheet, CheckCircle } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: Upload,
    title: 'Upload Your Invoices',
    description: 'Drag & drop files, connect Google Drive, or manually enter expense details. We accept PDF, images, CSV, and more.',
    color: 'indigo',
  },
  {
    step: '02',
    icon: Brain,
    title: 'AI Processes Everything',
    description: 'Our AI engine extracts vendor names, amounts, dates, tax info, and categorizes each expense automatically.',
    color: 'cyan',
  },
  {
    step: '03',
    icon: FileSpreadsheet,
    title: 'Review & Download',
    description: 'Review the processed data in our dashboard with charts and analytics, then download your Excel report.',
    color: 'emerald',
  },
  {
    step: '04',
    icon: CheckCircle,
    title: 'Import to Your Tool',
    description: 'Import the formatted Excel directly into Tally, QuickBooks, SAP, or any accounting software you use.',
    color: 'purple',
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; line: string }> = {
  indigo: { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/30', line: 'from-indigo-500/50' },
  cyan: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/30', line: 'from-cyan-500/50' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30', line: 'from-emerald-500/50' },
  purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30', line: 'from-purple-500/50' },
};

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 bg-[#0d0e1d]/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-3 block">How It Works</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            From invoice to report
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">in 4 simple steps</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-indigo-500/30 via-cyan-500/30 to-purple-500/30" />

          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const c = colorMap[step.color];
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className={`relative w-20 h-20 rounded-2xl ${c.bg} border ${c.border} flex items-center justify-center mb-6 z-10`}>
                  <Icon size={28} className={c.text} />
                  <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#0a0b14] border ${c.border} flex items-center justify-center`}>
                    <span className={`text-xs font-bold ${c.text}`}>{step.step}</span>
                  </div>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
