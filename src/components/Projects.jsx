import { useEffect, useRef } from "react"
import { Link, useNavigate } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import projectData from "../projects-data/projectsData.json"

gsap.registerPlugin(ScrollTrigger)

const mod = (value, length) => ((value % length) + length) % length

function Projects() {
  const navigate = useNavigate()
  const sectionRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const setRef = useRef(null)
  const stateRef = useRef({
    scrollOffset: 0,
    dragOffset: 0,
    setWidth: 0,
    dragging: false,
    moved: false,
    startX: 0,
    startDragOffset: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    inertiaTween: null,
  })

  const featuredProjects = projectData
    .filter((project) => !project.hidden && !project.disabled && project.featured)
    .slice(0, 6)

  const renderTrack = () => {
    const state = stateRef.current
    if (!trackRef.current || !state.setWidth) return
    const offset = state.scrollOffset + state.dragOffset
    gsap.set(trackRef.current, {
      x: -state.setWidth - mod(offset, state.setWidth),
    })
  }

  const measure = () => {
    if (!setRef.current) return
    stateRef.current.setWidth = setRef.current.offsetWidth
    renderTrack()
  }

  useEffect(() => {
    const state = stateRef.current
    measure()
    window.addEventListener("resize", measure)

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.removeEventListener("resize", measure)
    }

    const mm = gsap.matchMedia()
    mm.add("(min-width: 320px)", () => {
      const section = sectionRef.current
      if (!section) return

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${Math.max(window.innerHeight * 1.6, stateRef.current.setWidth * 1.25)}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          // Page scroll drives the infinite loop; it never runs out of projects.
          stateRef.current.scrollOffset = self.progress * stateRef.current.setWidth * 1.25
          renderTrack()
        },
      })

      return () => trigger.kill()
    })

    const refresh = window.setTimeout(() => {
      measure()
      ScrollTrigger.refresh()
    }, 350)

    return () => {
      window.clearTimeout(refresh)
      window.removeEventListener("resize", measure)
      state.inertiaTween?.kill()
      mm.revert()
      ScrollTrigger.refresh()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onPointerDown = (event) => {
    // Let Visit Site (and any link/button) receive a real click instead
    // of being captured by the drag handler.
    if (event.target.closest("a, button")) return
    const state = stateRef.current
    state.inertiaTween?.kill()
    state.dragging = true
    state.moved = false
    state.startX = event.clientX
    state.lastX = event.clientX
    state.lastTime = performance.now()
    state.startDragOffset = state.dragOffset
    state.velocity = 0
    viewportRef.current?.setPointerCapture?.(event.pointerId)
  }

  const onPointerMove = (event) => {
    const state = stateRef.current
    if (!state.dragging) return

    const delta = event.clientX - state.startX
    if (Math.abs(delta) > 6) state.moved = true

    // Dragging left moves forward, dragging right moves back — infinitely.
    state.dragOffset = state.startDragOffset - delta

    const now = performance.now()
    const elapsed = Math.max(now - state.lastTime, 1)
    state.velocity = (-(event.clientX - state.lastX) / elapsed) * 16
    state.lastX = event.clientX
    state.lastTime = now
    renderTrack()
  }

  const endDrag = () => {
    const state = stateRef.current
    if (!state.dragging) return
    state.dragging = false

    if (Math.abs(state.velocity) > 0.5) {
      const proxy = { value: state.dragOffset }
      state.inertiaTween = gsap.to(proxy, {
        value: state.dragOffset + state.velocity * 22,
        duration: 0.9,
        ease: "power3.out",
        onUpdate: () => {
          state.dragOffset = proxy.value
          renderTrack()
        },
      })
    }

    window.setTimeout(() => {
      state.moved = false
    }, 80)
  }

  const preventClickAfterDrag = (event) => {
    if (stateRef.current.moved) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  const handleViewAll = (event) => {
    event.preventDefault()
    // Remove the pinned slider cleanly before changing route; leaving its
    // pin-spacer/scroll position behind made /projects render black.
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill(true))
    window.scrollTo({ top: 0, left: 0, behavior: "instant" })
    navigate("/projects")
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" })
    })
  }

  return (
    <section ref={sectionRef} className="projects mt-20 overflow-hidden" id="projects">
      <div className="container">
        <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-10">
          <div>
            <span className="mb-4 block text-sm uppercase text-(--primary) lg:text-lg">Featured Projects</span>
            <h2 data-split className="text-2xl md:text-3xl lg:text-5xl">
              Some Things I've <span className="gradient-text">Built</span>
            </h2>
            <p className="mt-4 max-w-2xl text-(--text-muted)">
              Scroll or drag sideways — the projects keep looping.
            </p>
          </div>
          <Link
            to="/projects"
            onClick={handleViewAll}
            className="rounded-full border border-(--border) bg-white/5 px-6 py-3 font-semibold transition-colors hover:border-[#C7CEDA]/60 hover:text-[#EDF1F7]"
          >
            View All Projects
          </Link>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={preventClickAfterDrag}
        aria-label="Featured projects. Drag sideways or scroll to browse."
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          {[0, 1, 2].map((copy) => (
            <div
              key={copy}
              ref={copy === 0 ? setRef : undefined}
              className="flex shrink-0 gap-5 pr-5"
              aria-hidden={copy > 0}
            >
              {featuredProjects.map((project) => {
                const live = project.links?.live
                const hasLive = live && live !== "#"
                return (
                  <article
                    key={`${copy}-${project.id}`}
                    className="group relative w-[82vw] max-w-[430px] shrink-0 overflow-hidden rounded-[1.75rem] border border-(--border) bg-(--surface) shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:w-[430px]"
                  >
                    <div className="relative h-[42vh] max-h-[420px] min-h-[300px] overflow-hidden">
                      <img
                        src={project.screenshot || project.profileImage || project.image}
                        alt={project.imgAlt || project.title}
                        loading="lazy"
                        decoding="async"
                        draggable="false"
                        className="project-loop-image h-full w-full object-cover object-top transition-[object-position,transform] duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100" />

                      <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 md:p-6">
                        <h3 className="line-clamp-2 max-w-[92%] text-lg font-bold leading-snug text-white md:text-xl">
                          {project.title}
                        </h3>
                        {hasLive && (
                          <a
                            href={live}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={copy > 0 ? -1 : 0}
                            onPointerDown={(event) => event.stopPropagation()}
                            className="mt-3 inline-flex rounded-full bg-gradient-to-r from-[#C7CEDA] to-[#8B95A7] px-4 py-2 text-xs font-extrabold text-white shadow-[0_14px_35px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105 md:text-sm"
                          >
                            Visit Site
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      <p className="container mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-(--text-muted)">
        <span aria-hidden="true">←</span> Drag or scroll <span aria-hidden="true">→</span>
      </p>
    </section>
  )
}

export default Projects
