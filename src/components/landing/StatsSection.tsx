import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const STATS = [
  { value: '2M+', label: 'Invoices Processed', color: 'indigo' },
  { value: '98.7%', label: 'AI Accuracy Rate', color: 'cyan' },
  { value: '500+', label: 'Companies Trust Us', color: 'emerald' },
  { value: '10x', label: 'Faster Than Manual', color: 'purple' },
];

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1, type: 'spring' }}
              className="text-center p-6 rounded-2xl bg-white/[0.03] border border-white/5"
            >
              <div className={`text-4xl font-black mb-2 bg-gradient-to-r ${
                stat.color === 'indigo' ? 'from-indigo-400 to-indigo-300' :
                stat.color === 'cyan' ? 'from-cyan-400 to-cyan-300' :
                stat.color === 'emerald' ? 'from-emerald-400 to-emerald-300' :
                'from-purple-400 to-purple-300'
              } bg-clip-text text-transparent`}>
                {stat.value}
              </div>
              <p className="text-white/50 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
