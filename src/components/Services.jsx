const services = [
  {
    title: 'Salla & Zid',
    description: 'Store setup and customisation for Gulf brands, with clear product pages and a smooth checkout journey.',
    items: ['Store setup', 'Theme customisation', 'CSS & JavaScript tweaks'],
  },
  {
    title: 'Shopify',
    description: 'Shopify stores that are easy to manage and ready for products, payments, shipping and day-to-day selling.',
    items: ['Store setup', 'Theme customisation', 'Apps, payments & shipping'],
  },
  {
    title: 'WordPress',
    description: 'Corporate, agency, WooCommerce and service websites built with Elementor, ACF and custom code where it matters.',
    items: ['WooCommerce stores', 'Elementor & ACF', 'Speed & SEO basics'],
  },
  {
    title: 'Custom React & Next.js Development',
    description: 'Custom-built web experiences and interfaces with React and Next.js, tailored to your product instead of a ready-made template.',
    items: ['Custom web apps', 'Next.js websites', 'GSAP animations'],
  },
];

function Services() {
  return (
    <section className="services mt-20" id="services" data-reveal>
      <div className="container">
        <div className="w-full mx-auto text-center">
          <span className="uppercase text-sm lg:text-lg text-(--primary) mb-4">Services</span>
          <h2 data-split className="text-2xl md:text-3xl lg:text-5xl mb-4">
            How I can <span className="gradient-text">help you</span>
          </h2>
          <p className="text-(--text-muted) max-w-2xl mx-auto mb-10">
            From a new store to a fully custom website, I focus on clear design,
            smooth user experience and a site you can actually manage.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <article key={service.title} className="premium-card rounded-3xl p-6 text-left flex flex-col">
              <h3 className="text-xl lg:text-2xl mb-3">{service.title}</h3>
              <p className="text-(--text-muted) mb-5">{service.description}</p>
              <ul className="space-y-2 text-sm mt-auto">
                {service.items.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
