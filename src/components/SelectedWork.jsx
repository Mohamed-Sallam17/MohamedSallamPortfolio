import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import projectData from "../projects-data/projectsData.json"

gsap.registerPlugin(ScrollTrigger)

function SelectedWork() {
  const sectionRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const projects = projectData.filter((p) => !p.hidden && p.featured).slice(0, 5)
  const active = projects[index]

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: () => `+=${window.innerHeight * (projects.length - 0.4)}`,
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        setProgress(self.progress)
        const i = Math.min(projects.length - 1, Math.floor(self.progress * projects.length))
        setIndex((prev) => (prev === i ? prev : i))
      },
    })
    return () => { trigger.kill(); ScrollTrigger.refresh() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    gsap.fromTo(".work-anim", { opacity: 0, y: 36, filter: "blur(8px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.75, stagger: 0.08, ease: "power3.out", clearProps: "filter" })
    gsap.fromTo(".work-image", { opacity: 0, scale: 1.06, filter: "blur(14px) brightness(1.6)" },
      { opacity: 1, scale: 1, filter: "blur(0px) brightness(1)", duration: 1, ease: "power3.out", clearProps: "filter" })
  }, [index])

  const segmentProgress = (i) => Math.max(0, Math.min(1, progress * projects.length - i))

  return (
    <section ref={sectionRef} className="relative flex min-h-dvh flex-col overflow-hidden px-5 pb-10 pt-24 md:px-10" id="projects">
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-white/70 md:text-sm">
        <span className="flex items-center gap-4">
          <span aria-hidden="true" className="inline-block h-px w-10 bg-[#C9A227]" />
          Selected Work
        </span>
        <span>{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
      </div>

      <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[38%_62%]">
        <div key={`text-${active.id}`} className="relative z-10 order-2 lg:order-1">
          <h3 className="work-anim text-5xl font-black uppercase leading-[0.98] tracking-tight text-white md:text-7xl">
            {active.title}
          </h3>
          <p className="work-anim mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#E8C766]">
            {active.categories?.join(" · ")}
          </p>
          <p className="work-anim mt-5 max-w-md text-base leading-relaxed text-white/70 md:text-lg">
            {active.description}
          </p>
          {active.links?.live && active.links.live !== "#" && (
            <a href={active.links.live} target="_blank" rel="noopener noreferrer"
               className="work-anim mt-8 inline-block border-b border-[#C9A227] pb-1 text-xs font-bold uppercase tracking-[0.25em] text-white transition hover:text-[#E8C766]">
              Visit Site
            </a>
          )}
          <div className="work-anim mt-6">
            <Link to="/projects" className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50 transition hover:text-[#E8C766]">
              View All Projects
            </Link>
          </div>
        </div>

        <div key={`img-${active.id}`} className="relative order-1 lg:order-2">
          <div aria-hidden="true" className="absolute -inset-8 rounded-[2rem] bg-[#C9A227]/10 blur-3xl" />
          <img
            src={active.screenshot || active.profileImage}
            alt={active.title}
            draggable="false"
            className="work-image relative h-[42vh] w-full rounded-xl border border-white/10 object-cover object-top shadow-[0_40px_90px_rgba(0,0,0,0.65)] lg:h-[68vh]"
          />
        </div>
      </div>

      <div className="relative z-10 grid gap-4" style={{ gridTemplateColumns: `repeat(${projects.length}, 1fr)` }}>
        {projects.map((p, i) => (
          <div key={p.id}>
            <div className="h-px w-full bg-white/20">
              <div className="h-px bg-[#E8C766]" style={{ width: `${segmentProgress(i) * 100}%` }} />
            </div>
            <p className={`mt-2 truncate text-[10px] font-semibold uppercase tracking-[0.2em] md:text-xs ${i === index ? "text-white" : "text-white/35"}`}>
              {String(i + 1).padStart(2, "0")} <span className="ms-2">{p.title}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
export default SelectedWork
