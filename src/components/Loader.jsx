import { useEffect, useRef, useState } from "react"
import gsap from "gsap"

function Loader() {
  const [visible, setVisible] = useState(
    () =>
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !window.sessionStorage.getItem("portfolio-loader-seen")
  )
  const rootRef = useRef(null)

  useEffect(() => {
    if (!visible) return

    window.sessionStorage.setItem("portfolio-loader-seen", "1")
    const failsafe = window.setTimeout(() => setVisible(false), 2400)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => setVisible(false),
      })

      tl.fromTo(".loader-logo", { opacity: 0, scale: 0.82, rotate: -4 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.55 })
        .fromTo(".loader-letter", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.035 }, "-=0.2")
        .fromTo(".loader-bar", { scaleX: 0 }, { scaleX: 1, duration: 0.75, ease: "power2.inOut" }, "-=0.25")
        .to(rootRef.current, { yPercent: -100, duration: 0.65, ease: "power4.inOut", delay: 0.12 })
    }, rootRef)

    return () => {
      window.clearTimeout(failsafe)
      ctx.revert()
    }
  }, [visible])

  if (!visible) return null

  return (
    <div ref={rootRef} className="pointer-events-none fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-black" aria-label="Loading portfolio">
      <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#8A6D1F]/20 blur-3xl" />
      <img src="/assets/logo.svg" alt="Mohamed Sallam logo" className="loader-logo relative w-56 max-w-[72vw]" />
      <p className="relative mt-7 text-sm uppercase tracking-[0.45em] text-(--text-muted)">
        {"Portfolio".split("").map((letter, index) => (
          <span key={index} className="loader-letter inline-block">{letter}</span>
        ))}
      </p>
      <div className="relative mt-6 h-1 w-52 overflow-hidden rounded-full bg-white/10">
        <div className="loader-bar h-full w-full origin-left rounded-full bg-gradient-to-r from-[#C9A227] to-[#8A6D1F]" />
      </div>
    </div>
  )
}

export default Loader
