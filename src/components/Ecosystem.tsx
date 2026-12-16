import { motion } from 'framer-motion';
import { COURSES } from '../constants';
import { Clock, ArrowRight } from 'lucide-react';

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="py-32 bg-brand-beige overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <span className="text-brand-gold font-sans text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
              Continuous Learning
            </span>
            <h2 className="text-brand-navy font-serif text-5xl md:text-6xl tracking-tight leading-none mb-8">
              The Academy of <br />
              <span className="italic">Intelligent Exporting</span>
            </h2>
          </div>
          <button className="border-b-2 border-brand-navy pb-2 font-sans text-sm font-bold uppercase tracking-widest flex items-center gap-2 hover:text-brand-gold hover:border-brand-gold transition-colors">
            View All Courses
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {COURSES.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white group cursor-pointer overflow-hidden border border-brand-navy/5 shadow-2xl shadow-brand-navy/5"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-brand-gold text-white px-4 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.2em]">
                    {course.tag}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 text-brand-slate text-xs mb-4 uppercase tracking-widest font-medium">
                  <Clock className="w-4 h-4" />
                  {course.duration}
                </div>
                <h3 className="text-brand-navy font-serif text-2xl mb-6 group-hover:text-brand-gold transition-colors">
                  {course.title}
                </h3>
                <div className="flex items-center justify-between pt-6 border-t border-brand-navy/5">
                  <span className="text-brand-navy font-sans text-xs font-bold uppercase tracking-widest">
                    Enroll Now
                  </span>
                  <div className="w-10 h-10 border border-brand-navy/10 rounded-full flex items-center justify-center group-hover:bg-brand-navy group-hover:text-white transition-all transform group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="hidden lg:flex flex-col justify-center p-12 border-2 border-brand-navy border-dashed text-center"
          >
            <h3 className="text-brand-navy font-serif text-2xl mb-4 italic">
              New Curriculum Coming Soon
            </h3>
            <p className="text-brand-slate font-sans text-sm mb-8 leading-relaxed">
              We are developing specialized programs for Luxury Goods and Agricultural exports.
            </p>
            <button className="bg-brand-navy text-white py-4 font-sans font-bold uppercase tracking-widest text-xs">
              Join Waitlist
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
