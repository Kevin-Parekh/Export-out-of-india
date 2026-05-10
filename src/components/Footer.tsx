import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Instagram, Linkedin, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-32 pb-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-16 mb-32">
        <div className="md:col-span-5">
          <a href="/" className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-brand-gold flex items-center justify-center">
              <span className="text-white font-serif text-3xl font-bold italic">E</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-serif font-bold text-2xl leading-tight tracking-tight uppercase">
                Export Out
              </span>
              <span className="text-brand-gold font-sans text-[12px] font-bold uppercase tracking-[0.2em] leading-none">
                Of India
              </span>
            </div>
          </a>
          <p className="text-white/60 font-sans leading-relaxed text-lg max-w-sm mb-12">
            The definitive ecosystem for the modern Indian exporter. Built for trust, scale, and global dominance.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="w-12 h-12 border border-white/20 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-12 h-12 border border-white/20 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="w-12 h-12 border border-white/20 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-colors">
              <Globe className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="md:col-span-2 md:col-start-7">
          <h5 className="font-sans font-bold uppercase tracking-[0.2em] text-xs mb-8 text-brand-gold">
            Ecosystem
          </h5>
          <ul className="flex flex-col gap-4 font-sans text-sm text-white/70">
            <li><a href="#" className="hover:text-white transition-colors">Resources</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Courses</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Webinars</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h5 className="font-sans font-bold uppercase tracking-[0.2em] text-xs mb-8 text-brand-gold">
            Company
          </h5>
          <ul className="flex flex-col gap-4 font-sans text-sm text-white/70">
            <li><a href="#" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Mentorship</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h5 className="font-sans font-bold uppercase tracking-[0.2em] text-xs mb-8 text-brand-gold">
            Legal
          </h5>
          <ul className="flex flex-col gap-4 font-sans text-sm text-white/70">
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Trade</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-white/40 font-sans text-xs uppercase tracking-widest">
          © 2024 Export Out Of India Platform. All Rights Reserved.
        </p>
        <div className="flex items-center gap-12">
          <button className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-widest hover:text-brand-gold transition-colors">
            Back to Top <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Gigantic background typo */}
      <div className="absolute -bottom-20 -left-10 text-[20vw] font-serif font-black text-white/[0.02] leading-none select-none pointer-events-none whitespace-nowrap">
        GLOBAL GATEWAY
      </div>

      {/* Floating CTA */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-10 right-10 bg-green-500 text-white p-4 rounded-full shadow-2xl z-40 flex items-center gap-3 pr-6 group"
      >
        <div className="bg-white/20 p-1 rounded-full">
          <MessageCircle className="w-6 h-6 fill-white" />
        </div>
        <span className="font-sans font-bold uppercase tracking-wider text-sm hidden md:block">
          WhatsApp Expert
        </span>
      </motion.button>
    </footer>
  );
}
