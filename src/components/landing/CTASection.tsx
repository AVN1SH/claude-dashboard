import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/30 via-purple-600/20 to-cyan-600/20" />
          <div className="absolute inset-0 border border-indigo-500/20 rounded-3xl" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
          <div className="relative z-10 text-center py-16 px-8">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center mx-auto mb-6">
              <Zap size={24} className="text-indigo-400" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Ready to automate
              <br />
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">your expenses?</span>
            </h2>
            <p className="text-white/50 mb-8 max-w-lg mx-auto">
              Join 500+ companies that trust ExpenseAI to process millions of invoices every month.
            </p>
            <Link
              to="/dashboard"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all hover:shadow-2xl hover:shadow-indigo-500/30"
            >
              Open Dashboard Free
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
