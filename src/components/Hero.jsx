import { useEffect, useRef } from "react"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { Link } from "react-router-dom"
import LiquidDots from "./LiquidDots"

gsap.registerPlugin(SplitText)

function Hero() {
  const sectionRef = useRef(null)
  const dotsRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      const split = SplitText.create(".hero-title", { type: "chars,words,lines", mask: "lines", charsClass: "split-char", linesClass: "split-line" })
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
      tl.fromTo(split.chars, { yPercent: 115, rotateX: -50, opacity: 0 }, { yPercent: 0, rotateX: 0, opacity: 1, duration: 0.9, stagger: 0.025, ease: "power4.out", clearProps: "transform,opacity" })
        .fromTo(".hero-fade", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 }, "-=0.45")
        .fromTo(".hero-dots", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 1 }, "-=0.6")
      gsap.to(".hero-dots", { y: -14, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 })
    }, sectionRef)

    const section = sectionRef.current
    const onMove = (e) => {
      if (!dotsRef.current || window.innerWidth < 768) return
      const rect = section.getBoundingClientRect()
      const relX = (e.clientX - rect.left) / rect.width - 0.5
      const relY = (e.clientY - rect.top) / rect.height - 0.5
      gsap.to(dotsRef.current, { x: relX * 42, rotate: relX * 4, duration: 0.7, ease: "power3.out" })
      gsap.to(".hero-title", { x: relX * -16, duration: 0.9, ease: "power3.out" })
      void relY
    }
    section?.addEventListener("mousemove", onMove)
    return () => { section?.removeEventListener("mousemove", onMove); ctx.revert() }
  }, [])

  return (
    <section ref={sectionRef} className="relative flex min-h-dvh flex-col overflow-hidden bg-black">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(188,2,2,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(188,2,2,0.06)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-[10%] h-96 w-96 rounded-full bg-[#830000]/35 blur-3xl" />

      <div className="container relative z-10 flex flex-1 flex-col px-5 pb-36 pt-32 sm:px-8 lg:pb-40 lg:pt-36">
        <p className="hero-fade text-center text-xs font-semibold uppercase tracking-[0.35em] text-[#FF0000] md:text-sm">
          Mohamed Sallam · Frontend &amp; E-commerce Developer
        </p>

        <div className="overflow-hidden">
          <h1 className="hero-title hero-heading mt-4 w-full whitespace-nowrap text-center text-[13.5vw] font-black uppercase leading-[0.95] tracking-tight lg:text-[12.5vw]">
            Hi, I&apos;m Mohamed
          </h1>
        </div>

        <div ref={dotsRef} className="hero-dots pointer-events-auto absolute left-1/2 top-[46%] z-10 -translate-x-1/2 -translate-y-1/2 md:top-[52%]">
          <LiquidDots className="h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] lg:h-[520px] lg:w-[520px]" />
        </div>

        <div className="relative z-20 mt-auto flex items-end justify-between gap-6">
          <p className="hero-fade max-w-[220px] text-sm font-light uppercase leading-snug tracking-wide text-[#E8D9D9] md:max-w-[300px] md:text-xl">
            I build e-commerce stores ready to sell on Salla, Zid, Shopify &amp; WordPress
          </p>
          <div className="hero-fade flex flex-col items-end gap-3">
            <a
              href="https://wa.me/201006830249?text=Hello%20Mohamed%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you."
              target="_blank" rel="noopener noreferrer"
              className="rounded-full bg-gradient-to-r from-[#BC0202] to-[#830000] px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-[0_16px_45px_rgba(188,2,2,0.45)] transition hover:-translate-y-0.5 md:px-12 md:py-4 md:text-base"
            >
              Contact Me
            </a>
            <Link to="/#projects" className="text-xs font-semibold uppercase tracking-widest text-(--text-muted) transition hover:text-[#FF0000] md:text-sm">
              View my work
            </Link>
          </div>
        </div>

        <div className="hero-fade relative z-20 mt-10 grid grid-cols-3 gap-3 text-center md:max-w-2xl">
          {[["3+", "Years experience"], ["10+", "Projects shown"], ["Remote", "Freelance & full-time"]].map(([v, l]) => (
            <div key={l} className="premium-card rounded-2xl px-3 py-4">
              <p className="text-2xl font-black md:text-3xl">{v}</p>
              <p className="mt-1 text-xs text-(--text-muted) md:text-sm">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
