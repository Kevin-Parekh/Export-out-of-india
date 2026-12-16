import { motion } from 'framer-motion';
import { Users, Calendar, Megaphone, ArrowUpRight } from 'lucide-react';

export default function Community() {
  return (
    <section id="community" className="py-32 bg-brand-navy text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-brand-gold font-sans text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
              Join the Movement
            </span>
            <h2 className="text-white font-serif text-5xl md:text-7xl tracking-tight leading-none mb-8">
              A Network of <br />
              <span className="italic text-brand-gold">Modern Trade</span>
            </h2>
            <p className="text-white/60 font-sans text-lg leading-relaxed mb-12 max-w-lg">
              Don't navigate the global market alone. Join thousands of ambitious Indian exporters in our private community.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center text-brand-gold">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold uppercase tracking-widest text-xs mb-1">
                    private access
                  </h4>
                  <p className="text-white/40 text-sm">Vetted exporter network</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center text-brand-gold">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold uppercase tracking-widest text-xs mb-1">
                    monthly meetups
                  </h4>
                  <p className="text-white/40 text-sm">Across major Indian cities</p>
                </div>
              </div>
            </div>

            <button className="bg-white text-brand-navy px-12 py-5 font-sans font-bold uppercase tracking-widest hover:bg-brand-gold hover:text-white transition-all duration-500 flex items-center gap-2 group">
              Apply for Membership
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

          <div className="relative">
            <div className="aspect-square grid grid-cols-2 gap-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-1 rounded-sm"
              >
                <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale opacity-50" referrerPolicy="no-referrer" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-brand-gold p-8 flex flex-col justify-end"
              >
                <Megaphone className="w-12 h-12 mb-6" />
                <h3 className="font-serif text-3xl font-bold leading-tight">Weekly <br />Industry Insights</h3>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white/10 p-8 flex flex-col justify-center text-center"
              >
                <span className="text-5xl font-serif font-bold italic block mb-2">12k+</span>
                <span className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold opacity-60">Active Members</span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-white/5 border border-white/10 p-1 rounded-sm"
              >
                <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale opacity-50" referrerPolicy="no-referrer" />
              </motion.div>
            </div>
            
            {/* Absolute element */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-gold/10 rounded-full blur-3xl animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
