import { useEffect, useRef } from "react"
import gsap from "gsap"
import { Link } from "react-router-dom"
import HeroDots from "./HeroDots"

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
    <section ref={sectionRef} className="relative flex min-h-dvh flex-col overflow-hidden">
      <HeroDots />
      <div className="flex w-full flex-1 items-center justify-center">
        <div className="grid w-full">
          {PAIRS.map(([first, second], i) => (
            <div
              key={first}
              className="hero-pair invisible col-start-1 row-start-1 flex items-center"
              aria-hidden={i > 0}
            >
              <h1 className="sr-only">{first} {second}</h1>
              <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 px-5 md:px-10">
                <span className="hero-word block self-start text-[13.5vw] font-semibold uppercase leading-none tracking-tight text-white will-change-transform lg:text-[11vw]">
                  {first}
                </span>
                <span className="hero-word block self-end text-[13.5vw] font-semibold uppercase leading-none tracking-tight text-white will-change-transform lg:text-[11vw]">
                  {second}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end px-5 pb-7 md:px-10">
        <Link
          to="/#about"
          className="hero-scroll flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/80 transition hover:text-silver-bright md:text-xs"
        >
          Scroll
          <span className="hero-scroll-arrow inline-block" aria-hidden="true">↓</span>
        </Link>
      </div>
    </section>
  )
}
export default Hero
