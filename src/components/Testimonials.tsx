import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="success" className="py-32 bg-white flex flex-col items-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="text-center mb-24">
          <span className="text-brand-gold font-sans text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
            Success Stories
          </span>
          <h2 className="text-brand-navy font-serif text-5xl md:text-6xl tracking-tight leading-none italic">
            Trusted by Visionaries
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-brand-navy/10">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 md:p-20 relative"
            >
              <Quote className="absolute top-12 right-12 w-20 h-20 text-brand-navy/5 stroke-[0.5]" />
              
              <div className="relative z-10">
                <p className="text-brand-navy font-serif text-2xl md:text-3xl leading-relaxed mb-12 italic">
                  "{t.content}"
                </p>
                
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-none overflow-hidden border border-brand-navy/10">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-brand-navy font-sans font-bold uppercase tracking-widest text-sm">
                      {t.name}
                    </h4>
                    <p className="text-brand-gold font-sans text-xs uppercase tracking-wider font-semibold">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
