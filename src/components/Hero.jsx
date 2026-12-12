import { GrDownload } from 'react-icons/gr';
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa';

function Hero() {
  return (
    <section className="hero-section min-h-dvh relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-400/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[-8rem] top-1/3 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="min-h-dvh container mx-auto p-4 pt-28 relative z-10">
        <div className="min-h-[calc(100dvh-7rem)] flex justify-center items-center flex-col text-center space-y-6">
          <div className="hero-reveal">
            <p className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 uppercase tracking-widest text-sm lg:text-lg text-(--primary) mb-4">
              Mohamed Sallam · Frontend & E-commerce Developer
            </p>
            <h1 className="text-4xl lg:text-6xl font-bold leading-[1.4]">
              I build e-commerce stores<br />
              <span className="gradient-text">that are ready to sell</span>
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-base md:text-xl text-(--text-muted) leading-relaxed">
              3+ years building stores and websites on Salla, Zid, Shopify,
              WooCommerce and WordPress — plus fast React frontends for
              remote and Gulf clients.
            </p>
          </div>
          <div className="hero-reveal flex flex-wrap items-center justify-center gap-3 md:gap-5">
            <a href="https://wa.me/201006830249?text=Hello%20Mohamed%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you." target="_blank" rel="noopener noreferrer" className="py-4 px-5 text-sm md:text-base bg-gradient-to-r from-violet-400 to-cyan-400 text-slate-950 font-semibold rounded-full shadow-[0_12px_35px_rgba(139,92,246,0.35)] hover:shadow-[0_16px_45px_rgba(139,92,246,0.45)] transition-shadow border border-(--border) flex items-center gap-2 cursor-pointer">
              <FaWhatsapp />
              Hire Me on WhatsApp
            </a>
            <a href="/#projects" className="py-4 px-5 text-sm md:text-base bg-white/5 backdrop-blur rounded-full border border-(--border) flex items-center gap-2 cursor-pointer hover:border-violet-400/50 transition-colors">
              <FaArrowRight className="text-(--primary)" />
              View My Work
            </a>
            <a href="/Mohamed Sallam-Frontend Developer-CV.pdf" download="Mohamed Sallam-Frontend Developer-CV.pdf" className="py-4 px-5 text-sm md:text-base bg-white/5 backdrop-blur rounded-full border border-(--border) flex items-center gap-2 cursor-pointer hover:border-violet-400/50 transition-colors" target="_blank" rel="noopener noreferrer">
              <GrDownload className="text-(--primary)" />
              Download CV
            </a>
          </div>
          <div className="hero-reveal grid grid-cols-3 gap-3 md:gap-5 max-w-2xl w-full">
            {[['3+ years', 'Experience'], ['Salla · Zid · Shopify', 'Store platforms'], ['Remote', 'Freelance & full-time']].map(([value, label]) => (
              <div key={label} className="premium-card rounded-2xl px-3 py-4">
                <p className="text-sm md:text-lg font-bold">{value}</p>
                <p className="text-xs md:text-sm text-(--text-muted)">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
