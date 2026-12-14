import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
const words = ["Salla", "Zid", "WordPress", "Shopify", "WooCommerce"]

function SkillsMarquee() {
  const trackRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const tween = gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 22,
      ease: "none",
      repeat: -1,
    })
    // Scrolling down speeds the marquee up; scrolling up runs it backwards.
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const velocity = self.getVelocity()
        const scale = gsap.utils.clamp(-6, 6, 1 + velocity / 350)
        gsap.to(tween, { timeScale: scale, duration: 0.35, overwrite: true })
        gsap.to(tween, { timeScale: 1, duration: 1.1, delay: 0.45, overwrite: false })
      },
    })
    return () => { trigger.kill(); tween.kill() }
  }, [])

  const row = [...words, ...words, ...words, ...words]
  return (
    <section className="overflow-hidden border-y border-white/15 py-6 md:py-8" id="skills" aria-label="Platforms">
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {row.map((word, i) => (
          <span key={i} className="flex items-center whitespace-nowrap text-5xl font-medium uppercase leading-none tracking-tight text-white md:text-7xl">
            <span className="px-6 md:px-10">{word}</span>
            <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-white md:h-4 md:w-4" />
          </span>
        ))}
      </div>
    </section>
  )
}
export default SkillsMarquee
