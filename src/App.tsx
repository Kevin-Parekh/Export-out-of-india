import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Ecosystem from './components/Ecosystem';
import Testimonials from './components/Testimonials';
import Community from './components/Community';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Ecosystem />
        <Testimonials />
        <Community />
        
        {/* Final CTA Section */}
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-6 text-center border-y border-brand-navy/5 py-32">
            <span className="text-brand-gold font-sans text-xs font-bold uppercase tracking-[0.3em] mb-8 block">
              Your Journey Begins Here
            </span>
            <h2 className="text-brand-navy font-serif text-5xl md:text-7xl tracking-tight leading-[0.9] mb-12 text-balance">
              Take Your Business to the <br />
              <span className="italic">Global Stage Today</span>
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <button className="bg-brand-navy text-white px-12 py-5 font-sans font-bold uppercase tracking-widest hover:bg-brand-gold transition-colors duration-500 w-full sm:w-auto">
                Start Exporting Now
              </button>
              <button className="text-brand-navy font-sans font-bold uppercase tracking-widest editorial-underline">
                Talk to an Expert
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
