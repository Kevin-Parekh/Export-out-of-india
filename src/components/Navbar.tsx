import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../constants';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'py-4 glass shadow-sm' : 'py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-navy flex items-center justify-center rounded-sm group-hover:bg-brand-gold transition-colors duration-500">
            <span className="text-white font-serif text-xl font-bold italic">E</span>
          </div>
          <div className="flex flex-col">
            <span className="text-brand-navy font-serif font-bold text-lg leading-tight tracking-tight uppercase">
              Export Out
            </span>
            <span className="text-brand-gold font-sans text-[10px] font-bold uppercase tracking-[0.2em] leading-none">
              Of India
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-brand-navy font-sans text-sm font-medium uppercase tracking-wider editorial-underline opacity-80 hover:opacity-100 transition-opacity"
            >
              {link.label}
            </a>
          ))}
          <button className="bg-brand-navy text-white px-8 py-3 rounded-none font-sans text-sm font-bold uppercase tracking-widest hover:bg-brand-gold transition-colors duration-500 flex items-center gap-2">
            Get Started
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-brand-navy p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass border-t border-brand-navy/5 p-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-brand-navy font-serif text-2xl"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <button className="bg-brand-navy text-white w-full py-4 font-sans font-bold uppercase tracking-widest">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
