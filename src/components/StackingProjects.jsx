import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import projectData from "../projects-data/projectsData.json"

gsap.registerPlugin(ScrollTrigger)

function StackingProjects() {
  const rootRef = useRef(null)
  const featured = projectData.filter((p) => !p.hidden && p.featured).slice(0, 3)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".stack-card")
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.to(card, {
          scale: 1 - (cards.length - 1 - i) * 0.04,
          filter: "brightness(0.55)",
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top top+=140", scrub: true },
        })
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={rootRef} className="relative z-10 -mt-10 rounded-t-[40px] bg-black px-4 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] md:-mt-14 md:rounded-t-[60px] md:px-10">
      <h2 data-split className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
        Project
      </h2>
      <div className="container mt-14">
        {featured.map((project, i) => (
          <div key={project.id} className="flex h-[85vh] items-start justify-center">
            <article
              className="stack-card sticky w-full rounded-[40px] border-2 border-silver-dim bg-[#0A0000] p-4 will-change-transform sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
              style={{ top: `calc(6rem + ${i * 28}px)` }}
            >
              <div className="flex flex-wrap items-center gap-4 md:gap-8">
                <p className="text-[clamp(3rem,9vw,120px)] font-black leading-none text-silver-dim">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div className="min-w-[180px] flex-1">
                  <p className="text-xs uppercase tracking-[0.3em] text-silver-bright">{project.categories?.join(" · ")}</p>
                  <h3 className="mt-1 text-2xl font-bold uppercase md:text-4xl">{project.title}</h3>
                </div>
                {project.links?.live && project.links.live !== "#" && (
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer"
                     className="rounded-full border-2 border-[#E8D9D9] px-8 py-3 text-sm font-semibold uppercase tracking-widest text-[#E8D9D9] transition hover:bg-white/10">
                    Live Project
                  </a>
                )}
              </div>
              <div className="mt-6 grid grid-cols-[40%_60%] gap-3 md:gap-5">
                <div className="flex flex-col gap-3 md:gap-5">
                  <img src={project.screenshot || project.profileImage} alt={project.title} loading="lazy" draggable="false"
                       className="h-[clamp(120px,16vw,230px)] w-full rounded-[32px] object-cover object-top md:rounded-[48px]" />
                  <img src={project.profileImage || project.screenshot} alt="" loading="lazy" draggable="false"
                       className="h-[clamp(140px,20vw,300px)] w-full rounded-[32px] object-cover object-bottom md:rounded-[48px]" />
                </div>
                <img src={project.screenshot || project.profileImage} alt="" loading="lazy" draggable="false"
                     className="h-full min-h-[280px] w-full rounded-[32px] object-cover object-top md:rounded-[48px]" />
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}

export default StackingProjects
