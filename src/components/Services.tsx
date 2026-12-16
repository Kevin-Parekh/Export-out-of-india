import { motion } from 'framer-motion';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';

export default function Services() {
  return (
    <section id="exporters" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 items-end mb-24">
          <div className="md:col-span-6">
            <span className="text-brand-gold font-sans text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
              Our Expertise
            </span>
            <h2 className="text-brand-navy font-serif text-5xl md:text-6xl tracking-tight leading-none">
              The Blueprint for <br />
              <span className="italic font-normal">Global Expansion</span>
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-brand-slate font-sans leading-relaxed">
              We provide the tools, knowledge, and network to navigate international trade with confidence and clarity.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-brand-navy/10 border-y border-brand-navy/10 mb-20">
          {SERVICES.map((service, index) => {
            const IconComponent = (Icons as any)[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-12 group hover:bg-brand-navy transition-colors duration-700"
              >
                <div className="w-12 h-12 mb-8 text-brand-gold group-hover:text-brand-ivory transition-colors">
                  <IconComponent className="w-full h-full stroke-1" />
                </div>
                <h3 className="text-brand-navy font-serif text-2xl mb-4 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-brand-slate group-hover:text-brand-ivory/60 transition-colors leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-8 pt-8 border-t border-brand-navy/5 group-hover:border-white/10">
                  <button className="text-brand-gold font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-2 group/btn">
                    Learn More 
                    <Icons.ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      
      {/* Decorative background grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-0">
        <div className="h-full w-full bg-[radial-gradient(#0F172A_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>
    </section>
  );
}
