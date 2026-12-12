import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import projectData from "../projects-data/projectsData.json"
import ProjectCard from "./ProjectCard"

gsap.registerPlugin(ScrollTrigger)

function Projects() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const progressRef = useRef(null)

  const featuredProjects = projectData
    .filter((project) => !project.hidden && project.featured)
    .slice(0, 6)

  const handleViewAll = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" })
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const mm = gsap.matchMedia()

    mm.add("(min-width: 768px)", () => {
      const track = trackRef.current
      const section = sectionRef.current
      if (!track || !section) return

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 48)

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`
            }
          },
        },
      })

      return () => tween.kill()
    })

    return () => {
      mm.revert()
      ScrollTrigger.refresh()
    }
  }, [])

  return (
    <section ref={sectionRef} className="projects mt-20 overflow-hidden" id="projects">
      <div className="container">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <span className="uppercase text-sm lg:text-lg text-(--primary) mb-4 block">Featured Projects</span>
            <h2 data-split className="text-2xl md:text-3xl lg:text-5xl">
              Some Things I've <span className="gradient-text">Built</span>
            </h2>
            <p className="text-(--text-muted) max-w-2xl mt-4">
              Scroll to move through a selection of featured stores and websites.
            </p>
          </div>
          <Link
            to="/projects"
            onClick={handleViewAll}
            className="rounded-full border border-(--border) bg-white/5 px-6 py-3 font-semibold hover:border-violet-400/60 hover:text-violet-300 transition-colors"
          >
            View All Projects
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto md:overflow-visible pb-4 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div ref={trackRef} className="flex w-max items-stretch gap-5 px-4 md:px-10 will-change-transform">
          {featuredProjects.map((project) => (
            <div key={project.id} className="w-[85vw] max-w-[420px] shrink-0 sm:w-[420px]">
              <ProjectCard project={project} />
            </div>
          ))}
          <div className="flex w-[70vw] max-w-[340px] shrink-0 items-center justify-center">
            <Link
              to="/projects"
              onClick={handleViewAll}
              className="premium-card rounded-3xl px-8 py-10 text-center text-xl font-bold hover:text-violet-300 transition-colors"
            >
              View All Projects →
            </Link>
          </div>
        </div>
      </div>

      <div className="container mt-8 hidden md:block">
        <div className="h-1 overflow-hidden rounded-full bg-white/10">
          <div ref={progressRef} className="h-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
        </div>
      </div>
    </section>
  )
}

export default Projects
