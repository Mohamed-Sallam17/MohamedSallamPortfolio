import PortfolioTabs from './PortfolioTabs';

function Projects() {
  return (
    <section className="projects mt-8" id="projects" data-aos="fade-up">
      <div className="container">
        <div className="about-content w-full mx-auto text-center">
          <span className="uppercase text-sm lg:text-lg text-(--primary) mb-4">
            Featured Projects
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-5xl mb-4">
            Some Things I've
            <span className="text-(--primary)"> Built</span>
          </h2>
          <p className="text-(--text-muted) max-w-2xl mx-auto mb-10">E-commerce stores first, then WordPress and React websites for agencies, services and brands.</p>
        </div>
        <PortfolioTabs/>
      </div>
    </section>
  );
}

export default Projects
