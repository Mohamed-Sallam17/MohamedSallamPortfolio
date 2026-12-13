import { useEffect, useRef } from "react"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { Link } from "react-router-dom"

gsap.registerPlugin(SplitText)

function Hero() {
  const sectionRef = useRef(null)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      const splits = gsap.utils.toArray(".hero-line").map((el) =>
        SplitText.create(el, { type: "chars,words,lines", mask: "lines", charsClass: "split-char", linesClass: "split-line" }))
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
      tl.fromTo(".hero-name", { opacity: 0, y: -18 }, { opacity: 1, y: 0, duration: 0.7 })
        .fromTo(splits.flatMap((s) => s.chars), { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.028, ease: "power4.out", clearProps: "transform,opacity" }, "-=0.3")
        .fromTo(".hero-fade", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 }, "-=0.5")
      gsap.to(".scroll-cue-dot", { y: 14, opacity: 0.15, duration: 1.15, ease: "power2.inOut", yoyo: true, repeat: -1 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative flex min-h-dvh flex-col justify-center overflow-hidden px-5 pb-24 pt-28 md:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute right-[-10%] top-[10%] h-[34rem] w-[34rem] rounded-full bg-[#C9A227]/10 blur-3xl" />
      <p className="hero-name relative text-sm font-semibold uppercase tracking-[0.4em] text-[#E8C766] md:text-base">
        Mohamed Sallam
      </p>
      <h1 className="relative mt-5 font-black uppercase leading-[0.92] tracking-tight text-white">
        <span className="hero-line block text-[15vw] lg:text-[12.5vw]">Frontend</span>
        <span className="hero-line block text-[15vw] lg:text-[12.5vw]">Developer<span className="text-[#C9A227]">.</span></span>
      </h1>
      <div className="relative mt-10 flex flex-wrap items-end justify-between gap-8">
        <p className="hero-fade max-w-xl text-lg leading-relaxed text-white/70 md:text-2xl">
          I build e-commerce stores ready to sell — on Salla, Zid, Shopify,
          WooCommerce and WordPress, plus custom React &amp; Next.js experiences.
        </p>
        <div className="hero-fade flex flex-wrap gap-3">
          <a href="https://wa.me/201006830249?text=Hello%20Mohamed%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you."
             target="_blank" rel="noopener noreferrer"
             className="rounded-full bg-[#C9A227] px-9 py-4 text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:-translate-y-0.5 hover:bg-[#E8C766] md:text-sm">
            Contact Me
          </a>
          <Link to="/#projects" className="rounded-full border border-white/30 px-9 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:border-[#C9A227] hover:text-[#E8C766] md:text-sm">
            Selected Work
          </Link>
        </div>
      </div>
      <div className="hero-fade relative mt-14 flex flex-wrap gap-x-10 gap-y-3 text-sm uppercase tracking-[0.2em] text-white/50">
        <span><strong className="text-white">3+</strong> Years</span>
        <span><strong className="text-white">10+</strong> Projects</span>
        <span><strong className="text-white">Remote</strong> Worldwide</span>
      </div>
      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-white/50 md:flex" aria-hidden="true">
        Scroll
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/25 pt-2">
          <span className="scroll-cue-dot h-2 w-2 rounded-full bg-[#E8C766]" />
        </span>
      </div>
    </section>
  )
}
export default Hero
