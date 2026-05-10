import { motion } from 'framer-motion';
import { STATS } from '../constants';

export default function Stats() {
  return (
    <section className="bg-brand-navy text-white py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-px md:bg-white/10">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="md:p-12 md:bg-brand-navy text-center md:text-left"
            >
              <div className="flex items-baseline justify-center md:justify-start gap-1 mb-2">
                <span className="text-4xl md:text-6xl font-serif font-bold text-brand-gold">
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span className="text-2xl font-serif text-brand-gold/60">
                    {stat.suffix}
                  </span>
                )}
              </div>
              <p className="text-white/60 font-sans text-xs uppercase tracking-[0.2em] font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Subtle motion pattern */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"
        />
      </div>
    </section>
  );
}
