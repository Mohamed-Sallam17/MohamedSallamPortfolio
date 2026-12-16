import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import archive from "../archive-data/archiveData.json"

gsap.registerPlugin(ScrollTrigger)

function Row({ items, reverse = false }) {
  const trackRef = useRef(null)
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const tween = gsap.to(track, {
      xPercent: reverse ? 0 : -50,
      startAt: { xPercent: reverse ? -50 : 0 },
      duration: 55,
      ease: "none",
      repeat: -1,
    })
    const pause = () => tween.pause()
    const play = () => tween.play()
    track.addEventListener("mouseenter", pause)
    track.addEventListener("mouseleave", play)
    return () => {
      track.removeEventListener("mouseenter", pause)
      track.removeEventListener("mouseleave", play)
      tween.kill()
    }
  }, [reverse])

  return (
    <div className="overflow-hidden">
      <div ref={trackRef} className="flex w-max gap-5 pr-5">
        {[...items, ...items].map((item, i) => (
          <a
            key={`${item.id}-${i}`}
            href="/websites"
            className="group relative block w-[300px] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.03] md:w-[420px]"
          >
            <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
              <span className="h-2 w-2 rounded-full bg-white/30" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
              <span className="ml-3 truncate text-[11px] tracking-wide text-white/45">
                {item.title} — as delivered
              </span>
            </div>
            <div className="relative h-[210px] overflow-hidden md:h-[270px]">
              <img
                src={item.screenshots[0]}
                alt={`${item.title} full page screenshot`}
                loading="lazy" decoding="async"
                className="w-full transition-transform duration-[6000ms] ease-linear group-hover:-translate-y-[55%]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-silver">{item.platform}</p>
                  <p className="mt-1 text-lg font-medium text-white">{item.title}</p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition group-hover:border-silver group-hover:bg-silver/10">↗</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

function ArchiveSlider() {
  const sectionRef = useRef(null)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(".archive-word",
        { opacity: 0, y: 80, filter: "blur(20px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, stagger: 0.18, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 72%", toggleActions: "play none none reverse" } })
      gsap.fromTo(".archive-fade",
        { opacity: 0, y: 34 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%", toggleActions: "play none none reverse" } })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const half = Math.ceil(archive.length / 2)
  return (
    <section ref={sectionRef} id="archive" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <p className="archive-fade flex items-center gap-4 text-xs font-medium uppercase tracking-[0.3em] text-white/70">
          The Archive <span className="h-px w-16 bg-silver/60" />
        </p>
        <h2 className="mt-8 font-semibold uppercase leading-[0.95] tracking-tight text-white">
          <span className="archive-word block text-[13vw] lg:text-[8.5vw]">Every Store,</span>
          <span className="archive-word block text-right text-[13vw] lg:text-[8.5vw]">As Delivered</span>
        </h2>
        <p className="archive-fade mt-8 max-w-xl text-lg font-normal leading-relaxed text-white/55">
          Storefronts change with every season. This archive keeps each website
          exactly as it was handed over — full pages, preserved as built.
        </p>
      </div>

      <div className="archive-fade mt-14 flex flex-col gap-5 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <Row items={archive.slice(0, half)} />
        <Row items={archive.slice(half)} reverse />
      </div>

      <div className="archive-fade mt-14 flex justify-center px-5">
        <a
          href="/websites"
          className="menu-pill group relative overflow-hidden rounded-full px-9 py-4 text-xs font-semibold uppercase tracking-[0.22em]"
        >
          <span aria-hidden="true" className="menu-pill-shine pointer-events-none absolute inset-0 -translate-x-full transition-transform duration-700 ease-out group-hover:translate-x-full" />
          <span className="inline-flex items-center gap-3">
            See All Websites
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
          </span>
        </a>
      </div>
    </section>
  )
}

export default ArchiveSlider
