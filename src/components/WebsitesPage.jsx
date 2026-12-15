import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import archive from "../archive-data/archiveData.json"


function WebsiteCard({ item }) {
  const [active, setActive] = useState(0)
  return (
    <article className="websites-card group overflow-hidden rounded-2xl border border-white/15 bg-white/[0.03]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <span className="ml-3 flex-1 truncate rounded-full bg-white/[0.06] px-4 py-1 text-xs text-white/50">
          {item.title} — as delivered
        </span>
      </div>
      <div className="relative h-[420px] overflow-hidden md:h-[520px]">
        <img
          key={active}
          src={item.screenshots[active]}
          alt={`${item.title} full page screenshot`}
          loading="lazy"
          className="w-full transition-transform duration-[9000ms] ease-linear group-hover:[transform:translateY(calc(-100%+520px))]"
        />
        <span className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-white/25 bg-black/55 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/80 opacity-100 transition group-hover:opacity-0">
          Hover to scroll
        </span>
      </div>
      {item.screenshots.length > 1 && (
        <div className="flex gap-2 overflow-x-auto border-t border-white/10 px-4 py-3">
          {item.screenshots.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Screenshot ${i + 1} of ${item.title}`}
              className={`h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition ${i === active ? "border-silver" : "border-white/15 opacity-60 hover:opacity-100"}`}
            >
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}
      <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-silver">{item.platform}</p>
          <p className="mt-1 text-lg font-medium text-white">{item.title}</p>
        </div>
        {item.live && (
          <a href={item.live} target="_blank" rel="noopener noreferrer"
            className="whitespace-nowrap rounded-full border border-white/30 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:border-silver hover:text-silver-bright">
            Visit Site ↗
          </a>
        )}
      </div>
    </article>
  )
}

function WebsitesPage() {
  const pageRef = useRef(null)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(".websites-word",
        { opacity: 0, y: 80, filter: "blur(20px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, stagger: 0.18, ease: "power3.out" })
      gsap.fromTo(".websites-card",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", delay: 0.25 })
    }, pageRef)
    return () => ctx.revert()
  }, [])

  return (
    <main ref={pageRef} className="relative mx-auto max-w-[1600px] px-5 pb-24 pt-32 md:px-10 md:pt-40">
      <div className="flex items-center justify-between gap-4">
        <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.3em] text-white/70">
          The Archive <span className="h-px w-16 bg-silver/60" />
        </p>
        <a href="/" className="whitespace-nowrap rounded-full border border-white/30 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition hover:border-silver hover:text-silver-bright">
          Back to Home
        </a>
      </div>
      <h1 className="mt-10 font-semibold uppercase leading-[0.95] tracking-tight text-white">
        <span className="websites-word block text-[15vw] lg:text-[10vw]">All</span>
        <span className="websites-word block text-right text-[15vw] lg:text-[10vw]">Websites</span>
      </h1>
      <p className="mt-8 max-w-xl text-lg font-normal leading-relaxed text-white/55">
        Every website preserved exactly as delivered. Hover any frame to walk through the full page.
      </p>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {archive.map((item) => (
          <WebsiteCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  )
}

export default WebsitesPage
