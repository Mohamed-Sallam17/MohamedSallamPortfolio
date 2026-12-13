function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-black px-5 py-24 text-center sm:px-8 md:py-32" data-reveal>
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-silver-dim/35 blur-3xl" />
      <div className="container relative">
        <p className="text-sm uppercase tracking-[0.35em] text-silver-bright">Have a store in mind?</p>
        <h2 data-split className="hero-heading mt-5 text-[clamp(3.2rem,12vw,170px)] font-black uppercase leading-[0.95] tracking-tight">
          Let&apos;s build it
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-(--text-muted)">
          Tell me about your store or website and I&apos;ll reply with the clearest next step.
        </p>
        <a
          href="https://wa.me/201006830249?text=Hello%20Mohamed%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex rounded-full bg-gradient-to-r from-silver to-silver-dim px-12 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-[0_18px_50px_rgb(var(--silver-rgb)/0.4)] transition hover:-translate-y-0.5 md:text-base"
        >
          Contact Me
        </a>
      </div>
    </section>
  )
}

export default ContactCTA
