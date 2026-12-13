const steps = [
  ["01", "Discover", "We map your store, products, customers and goals before touching design."],
  ["02", "Design", "A clear storefront direction: layout, product pages and checkout journey."],
  ["03", "Build", "Store setup and customisation on Salla, Zid, Shopify or WordPress, with custom code where it matters."],
  ["04", "Launch & Grow", "Payments, shipping, speed and SEO basics checked, then support after launch."],
]

function ProcessSection() {
  return (
    <section className="bg-black px-5 py-20 sm:px-8 md:px-10 md:py-28" data-reveal>
      <div className="container">
        <span className="mb-4 block text-center text-sm uppercase tracking-[0.3em] text-silver-bright">How we work</span>
        <h2 data-split className="hero-heading text-center text-[clamp(3rem,11vw,150px)] font-black uppercase leading-none tracking-tight">Process</h2>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([num, title, text]) => (
            <article key={num} className="premium-card rounded-[2rem] p-7">
              <p className="text-6xl font-black text-silver-dim">{num}</p>
              <h3 className="mt-5 text-2xl font-bold uppercase">{title}</h3>
              <p className="mt-3 leading-relaxed text-(--text-muted)">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
