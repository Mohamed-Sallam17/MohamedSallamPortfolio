import { useEffect, useRef } from "react"
import projectData from "../projects-data/projectsData.json"

function MarqueeSection() {
  const sectionRef = useRef(null)
  const row1Ref = useRef(null)
  const row2Ref = useRef(null)
  const shots = projectData.filter((p) => !p.hidden && (p.screenshot || p.profileImage))
  const row1 = shots.slice(0, 6)
  const row2 = shots.slice(6).concat(shots.slice(0, 2))

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const section = sectionRef.current
        if (!section) return
        const offset = (window.scrollY - section.offsetTop + window.innerHeight) * 0.3
        if (row1Ref.current) row1Ref.current.style.transform = `translateX(${offset - 900}px)`
        if (row2Ref.current) row2Ref.current.style.transform = `translateX(${-(offset - 200)}px)`
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf) }
  }, [])

  const Tile = ({ project }) => (
    <img
      src={project.screenshot || project.profileImage}
      alt={project.title}
      loading="lazy"
      decoding="async"
      draggable="false"
      className="h-[190px] w-[300px] shrink-0 rounded-2xl border border-silver-dim/60 object-cover object-top md:h-[270px] md:w-[420px]"
    />
  )

  return (
    <section ref={sectionRef} className="overflow-hidden bg-black pb-10 pt-24 sm:pt-32" aria-label="Project screenshots marquee">
      <div className="flex flex-col gap-3">
        <div ref={row1Ref} className="flex w-max gap-3 will-change-transform">
          {[...row1, ...row1, ...row1].map((p, i) => <Tile key={`r1-${i}`} project={p} />)}
        </div>
        <div ref={row2Ref} className="flex w-max gap-3 will-change-transform">
          {[...row2, ...row2, ...row2].map((p, i) => <Tile key={`r2-${i}`} project={p} />)}
        </div>
      </div>
    </section>
  )
}

export default MarqueeSection
