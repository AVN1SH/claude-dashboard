import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, Menu, X } from 'lucide-react';
import LoginModal from '../ui/LoginModal';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#0a0b14]/90 backdrop-blur-xl border-b border-white/5 shadow-2xl' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-bold text-white text-lg">ExpenseAI</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {['Features', 'How it Works', 'Pricing'].map(item => (
                <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-white/60 hover:text-white text-sm transition-colors">
                  {item}
                </a>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <button onClick={() => setLoginOpen(true)}
                className="text-white/70 hover:text-white text-sm transition-colors px-3 py-1.5">
                Sign In
              </button>
              <Link to="/dashboard"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-all hover:shadow-lg hover:shadow-indigo-500/25">
                Open Dashboard
              </Link>
            </div>

            <button className="md:hidden text-white/70" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-[#0a0b14]/95 backdrop-blur-xl border-t border-white/5 overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-4">
                {['Features', 'How it Works', 'Pricing'].map(item => (
                  <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                    onClick={() => setMenuOpen(false)}>
                    {item}
                  </a>
                ))}
                <button onClick={() => { setLoginOpen(true); setMenuOpen(false); }}
                  className="text-left text-white/70 text-sm">
                  Sign In
                </button>
                <Link to="/dashboard" className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg text-center">
                  Open Dashboard
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
