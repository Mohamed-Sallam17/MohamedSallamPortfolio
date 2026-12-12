const services = [
  {
    title: 'Salla & Zid Stores',
    description: 'Arabic RTL store setup and customisation for Gulf brands, with clear product pages and a smooth checkout journey.',
    items: ['Store setup', 'Theme customisation', 'CSS & JavaScript tweaks'],
  },
  {
    title: 'Shopify & WooCommerce',
    description: 'E-commerce stores that are easy to manage and ready for payments, shipping and day-to-day selling.',
    items: ['WooCommerce setup', 'Shopify customisation', 'Payments & shipping'],
  },
  {
    title: 'WordPress Websites',
    description: 'Corporate, agency and service websites built with Elementor, ACF and custom code where it matters.',
    items: ['Elementor & ACF', 'Arabic / multilingual', 'Speed & SEO basics'],
  },
  {
    title: 'React Frontends',
    description: 'Fast, responsive interfaces with React, Tailwind CSS and modern JavaScript. Currently levelling up with Next.js.',
    items: ['React & Tailwind CSS', 'Responsive UI', 'GSAP animations'],
  },
];

function Services() {
  return (
    <section className="services mt-16" id="services" data-aos="fade-up">
      <div className="container">
        <div className="w-full mx-auto text-center">
          <span className="uppercase text-sm lg:text-lg text-(--primary) mb-4">Services</span>
          <h2 className="text-2xl md:text-3xl lg:text-5xl mb-4">
            How I can <span className="text-(--primary)">help you</span>
          </h2>
          <p className="text-(--text-muted) max-w-2xl mx-auto mb-10">
            From a new store to a full website rebuild, I focus on clear design,
            Arabic-first user experience and a site you can actually manage.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <article key={service.title} className="rounded-3xl bg-white p-6 shadow-[0_0_10px_0_rgba(0,0,0,0.1)] text-left">
              <h3 className="text-xl lg:text-2xl mb-3">{service.title}</h3>
              <p className="text-(--text-muted) mb-5">{service.description}</p>
              <ul className="space-y-2 text-sm">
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
