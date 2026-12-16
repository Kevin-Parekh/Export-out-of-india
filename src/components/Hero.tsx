import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-navy">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80&w=2000"
          alt="Portal Port"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/60 via-transparent to-brand-navy" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 relative z-10">
        <div className="md:col-span-8 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          >
            <span className="inline-block text-brand-gold font-sans text-xs font-bold uppercase tracking-[0.3em] mb-6">
              Empowering India's Global Ambition
            </span>
            <h1 className="text-white font-serif text-6xl md:text-8xl leading-[0.95] tracking-tight mb-8 text-balance">
              Export Out <br />
              <span className="italic text-brand-gold">Of India</span>
            </h1>
            <p className="text-brand-ivory/70 font-sans text-lg md:text-xl leading-relaxed max-w-xl mb-12 text-balance">
              The premier ecosystem for manufacturers and entrepreneurs to build world-class export businesses. From compliance to global logistics, your journey starts here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-brand-gold text-white px-10 py-4 font-sans font-bold uppercase tracking-widest hover:bg-white hover:text-brand-navy transition-all duration-500 shadow-xl shadow-brand-gold/10">
                Book Consultation
              </button>
              <button className="border border-white/20 text-white px-10 py-4 font-sans font-bold uppercase tracking-widest hover:bg-white/10 transition-all duration-500 backdrop-blur-sm">
                Explore Community
              </button>
            </div>
          </motion.div>
        </div>

        <div className="hidden lg:flex md:col-span-4 lg:col-start-9 items-end justify-end pb-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex flex-col items-center gap-12"
          >
            <div className="w-px h-32 bg-white/20" />
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-white/40"
            >
              <ArrowDown className="w-6 h-6" />
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Editorial Decorative Elements */}
      <div className="absolute right-0 bottom-0 p-12 hidden xl:block">
        <span className="writing-vertical-rl text-white/5 font-serif text-9xl font-bold italic select-none">
          MOVEMENT
        </span>
      </div>
    </section>
  );
}
