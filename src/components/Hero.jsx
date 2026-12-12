import { GrDownload } from 'react-icons/gr';
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa';

function Hero() {
  return (
    <section className="hero-section min-h-dvh relative overflow-hidden" data-aos="zoom-in">
      <div className="min-h-dvh container mx-auto p-4 pt-28 relative z-10">
        <div className="min-h-[calc(100dvh-7rem)] flex justify-center items-center flex-col text-center space-y-6">
          <div>
            <p className="uppercase text-sm lg:text-lg text-(--primary) mb-4">
              Mohamed Sallam · Frontend & E-commerce Developer
            </p>
            <h1 className="text-4xl lg:text-6xl font-bold leading-[1.4]">
              I build Arabic e-commerce stores<br />
              <span className="text-(--primary)">that are ready to sell</span>
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-base md:text-xl text-(--text-muted) leading-relaxed">
              3+ years building stores and websites on Salla, Zid, Shopify,
              WooCommerce and WordPress — plus fast React frontends for
              remote and Gulf clients.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
            <a href="https://wa.me/+201006830249" target="_blank" rel="noopener noreferrer" className="py-4 px-5 text-sm md:text-base bg-(--primary) text-white rounded-xl border border-(--border) flex items-center gap-2 cursor-pointer">
              <FaWhatsapp />
              Hire Me on WhatsApp
            </a>
            <a href="/#projects" className="py-4 px-5 text-sm md:text-base bg-white rounded-xl border border-(--border) flex items-center gap-2 cursor-pointer">
              <FaArrowRight className="text-(--primary)" />
              View My Work
            </a>
            <a href="/Mohamed Sallam-Frontend Developer-CV.pdf" download="Mohamed Sallam-Frontend Developer-CV.pdf" className="py-4 px-5 text-sm md:text-base bg-white rounded-xl border border-(--border) flex items-center gap-2 cursor-pointer" target="_blank" rel="noopener noreferrer">
              <GrDownload className="text-(--primary)" />
              Download CV
            </a>
          </div>
          <p className="text-sm text-(--text-muted)">Available for remote freelance projects and full-time roles</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
