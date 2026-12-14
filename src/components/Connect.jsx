import { useEffect, useRef } from "react"
import gsap from "gsap"
import { lazy, Suspense } from "react"
const PhysicsPile = lazy(() => import("./PhysicsPile"))
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const channels = [
  ["WhatsApp", "+20 100 683 0249", "https://wa.me/201006830249?text=Hello%20Mohamed%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you."],
  ["Email", "m.sallam1920@gmail.com", "mailto:m.sallam1920@gmail.com"],
  ["GitHub", "Mohamed-Sallam17", "https://github.com/Mohamed-Sallam17"],
  ["LinkedIn", "Mohamed Sallam", "https://www.linkedin.com/in/mohamed-sallam-46b3b6237"],
  ["CV", "View PDF", "/Mohamed Sallam-Frontend Developer-CV.pdf"],
]

function Connect() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(".connect-word",
        { opacity: 0, y: 80, filter: "blur(20px)" },
        {
          opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, stagger: 0.18, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none reverse" },
        })
      gsap.fromTo(".connect-row",
        { opacity: 0, y: 34 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.09, ease: "power3.out",
          scrollTrigger: { trigger: ".connect-rows", start: "top 88%", toggleActions: "play none none reverse" },
        })
      gsap.fromTo(".connect-sub",
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 55%", toggleActions: "play none none reverse" },
        })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative flex min-h-dvh flex-col justify-center overflow-hidden px-5 py-24 md:px-10" id="connect">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 h-[26rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-silver/8 blur-3xl" />

      <p className="relative flex items-center gap-4 text-xs font-medium uppercase tracking-[0.3em] text-white/70 md:text-sm">
        <span aria-hidden="true" className="inline-block h-px w-10 bg-white/60" />
        Connect
      </p>

      <h2 className="relative mt-8 font-semibold uppercase leading-[0.95] tracking-tight text-white">
        <span className="connect-word block text-[15vw] lg:text-[11vw]">Let&apos;s</span>
        <span className="connect-word block self-end text-right text-[15vw] text-white lg:text-[11vw]">Connect</span>
      </h2>

      <p className="connect-sub relative mt-10 max-w-xl text-lg font-normal leading-relaxed text-white/55 md:text-xl">
        Have a store to build, a theme to customise, or a website that needs to
        sell better? Tell me about it and I&apos;ll reply with the clearest next step.
      </p>

      <div className="connect-rows relative mt-14 border-t border-white/12">
        {channels.map(([label, , href], i) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="connect-row group flex items-center justify-between gap-6 border-b border-white/12 py-5 transition-colors hover:bg-white/[0.03] md:py-6"
          >
            <span className="flex items-baseline gap-5">
              <span className="text-xs font-normal tracking-[0.25em] text-white/35">0{i + 1}</span>
              <span className="text-2xl font-normal uppercase tracking-tight text-white transition group-hover:text-silver-bright md:text-4xl">{label}</span>
            </span>
            <span className="flex items-center gap-3 text-sm font-normal text-white/45 transition group-hover:text-white/80 md:gap-4 md:text-base">
              {label === "CV" && (
                <>
                  <button
                    type="button"
                    aria-label="Download CV"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      const a = document.createElement("a")
                      a.href = href
                      a.download = "Mohamed Sallam-Frontend Developer-CV.pdf"
                      document.body.appendChild(a)
                      a.click()
                      a.remove()
                    }}
<<<<<<< HEAD
                    className="flex h-10 items-center gap-2 rounded-full border border-white/25 px-4 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:border-silver hover:bg-silver/10"
=======
                    className="flex h-10 items-center gap-2 rounded-full border border-white/25 px-4 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:border-silver hover:bg-silver/10 cursor-pointer"
>>>>>>> 5b7bcd9ebcd716d5c0d02afbd51629c2e81e848c
                  >
                    ↓ Download
                  </button>
                </>
              )}
              <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition group-hover:border-silver group-hover:bg-silver/10">↗</span>
            </span>
          </a>
        ))}
      </div>

      <Suspense fallback={null}><PhysicsPile /></Suspense>

      <p className="relative mt-12 text-xs font-normal uppercase tracking-[0.3em] text-white/35">
        Remote — Worldwide
      </p>
    </section>
  )
}
export default Connect
