import { useEffect, useRef } from "react"
import gsap from "gsap"
import { Link } from "react-router-dom"

const PAIRS = [
  ["Frontend", "Developer"],
  ["Wordpress", "Developer"],
]

function Hero() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      const pairs = gsap.utils.toArray(".hero-pair")
      const tl = gsap.timeline({ repeat: -1, defaults: { ease: "power3.inOut" } })

      pairs.forEach((pair) => {
        const words = pair.querySelectorAll(".hero-word")
        tl.set(pair, { autoAlpha: 1 })
          .fromTo(words,
            { opacity: 0, y: 70, filter: "blur(22px)", scale: 1.04 },
            { opacity: 1, y: 0, filter: "blur(0px)", scale: 1, duration: 1.15, stagger: 0.18, ease: "power3.out" })
          .to(words, { x: (i) => (i === 0 ? 26 : -26), duration: 2.4, ease: "sine.inOut" }, "<")
          .to(words,
            { opacity: 0, y: -56, filter: "blur(22px)", scale: 0.98, duration: 0.95, stagger: 0.12, ease: "power3.in" },
            "+=1.7")
          .set(pair, { autoAlpha: 0 })
      })

      gsap.fromTo(".hero-scroll", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.7 })
      gsap.to(".hero-scroll-arrow", { y: 5, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: -1 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative h-dvh overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[54rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A227]/8 blur-3xl" />

      {PAIRS.map(([first, second], i) => (
        <div key={first} className="hero-pair invisible absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 lg:block lg:px-0" aria-hidden={i > 0}>
          <h1 className="sr-only">{first} {second}</h1>
          <span className="hero-word block text-center text-[15vw] font-semibold uppercase leading-[1.02] tracking-tight text-white will-change-transform lg:absolute lg:left-[2%] lg:top-[24%] lg:text-left lg:text-[11.5vw] lg:leading-none">
            {first}
          </span>
          <span className="hero-word block text-center text-[15vw] font-semibold uppercase leading-[1.02] tracking-tight text-white will-change-transform lg:absolute lg:bottom-[24%] lg:right-[2%] lg:text-right lg:text-[11.5vw] lg:leading-none">
            {second}
          </span>
        </div>
      ))}

      <Link
        to="/#about"
        className="hero-scroll absolute bottom-7 right-5 z-10 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/80 transition hover:text-[#E8C766] md:right-10 md:text-xs"
      >
        Scroll
        <span className="hero-scroll-arrow inline-block" aria-hidden="true">↓</span>
      </Link>
    </section>
  )
}
export default Hero
