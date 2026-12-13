function Connect() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-24 text-center md:px-10" id="connect">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A227]/10 blur-3xl" />
      <span className="relative text-xs font-semibold uppercase tracking-[0.4em] text-[#E8C766]">Connect</span>
      <h2 data-split className="relative mt-5 text-[clamp(3.2rem,12vw,170px)] font-black uppercase leading-[0.95] tracking-tight text-white">
        Let&apos;s Talk
      </h2>
      <p className="relative mt-7 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
        Have a store to build, a theme to customise, or a website that needs to
        sell better? Tell me about it and I&apos;ll reply with the clearest next step.
      </p>
      <div className="relative mt-11 flex flex-wrap justify-center gap-3">
        <a href="https://wa.me/201006830249?text=Hello%20Mohamed%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you."
           target="_blank" rel="noopener noreferrer"
           className="rounded-full bg-[#C9A227] px-11 py-4 text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:-translate-y-0.5 hover:bg-[#E8C766] md:text-sm">
          WhatsApp Me
        </a>
        <a href="mailto:m.sallam1920@gmail.com"
           className="rounded-full border border-white/30 px-11 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:border-[#C9A227] hover:text-[#E8C766] md:text-sm">
          Email Me
        </a>
      </div>
      <div className="relative mt-14 flex flex-wrap justify-center gap-x-10 gap-y-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
        <a className="transition hover:text-[#E8C766]" href="https://github.com/Mohamed-Sallam17" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a className="transition hover:text-[#E8C766]" href="https://www.linkedin.com/in/mohamed-sallam-46b3b6237" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="transition hover:text-[#E8C766]" href="/Mohamed Sallam-Frontend Developer-CV.pdf" target="_blank" rel="noopener noreferrer">Download CV</a>
      </div>
    </section>
  )
}
export default Connect
