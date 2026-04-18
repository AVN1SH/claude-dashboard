import { Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <span className="font-bold text-white">ExpenseAI</span>
        </div>
        <p className="text-white/30 text-sm">© 2025 ExpenseAI. All rights reserved.</p>
        <div className="flex items-center gap-6 text-white/40 text-sm">
          {['Privacy', 'Terms', 'Support'].map(l => (
            <a key={l} href="#" className="hover:text-white/70 transition-colors">{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
