const services = [
  ["Salla & Zid", "Store setup and customisation for Gulf brands, with clear product pages and a smooth checkout journey. Store setup, theme customisation, CSS & JavaScript tweaks."],
  ["Shopify", "Shopify stores that are easy to manage and ready for products, payments, shipping and day-to-day selling."],
  ["WordPress", "Corporate, agency, WooCommerce and service websites built with Elementor, ACF and custom code where it matters."],
  ["Custom React & Next.js Development", "Custom-built web experiences and interfaces with React and Next.js, tailored to your product instead of a ready-made template, with GSAP animations."],
]

function Services() {
  return (
    <section className="services mt-20 rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32" id="services" data-reveal>
      <div className="container">
        <h2 data-split className="mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28">
          Services
        </h2>
        <div className="mx-auto max-w-5xl">
          {services.map(([title, description], i) => (
            <article key={title} className="flex items-start gap-6 border-t border-black/15 py-8 last:border-b sm:gap-10 sm:py-10 md:py-12">
              <p className="text-[clamp(3rem,10vw,140px)] font-black leading-none text-[#C9A227]">
                {String(i + 1).padStart(2, "0")}
              </p>
              <div className="pt-2 md:pt-6">
                <h3 className="text-[clamp(1.1rem,2.2vw,2.1rem)] font-semibold uppercase leading-tight">{title}</h3>
                <p className="mt-3 max-w-2xl text-[clamp(0.9rem,1.6vw,1.25rem)] font-light leading-relaxed opacity-60">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
