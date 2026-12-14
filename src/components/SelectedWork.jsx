import { useEffect, useMemo, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import projectData from "../projects-data/projectsData.json"

gsap.registerPlugin(ScrollTrigger)


function SelectedWork({ projectsOverride, heading = "Selected Work", showViewAll = true }) {
  const navigate = useNavigate()
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const frameRef = useRef(null)
  const progressRef = useRef(0)
  const [progress, setProgress] = useState(0)

  const projects = useMemo(() => {
    if (projectsOverride?.length) return projectsOverride
    const visible = projectData.filter((p) => !p.hidden && !p.disabled)
    const featured = visible.filter((p) => p.featured)
    const rest = visible.filter((p) => !p.featured)
    return [...featured, ...rest].slice(0, 5)
  }, [projectsOverride])
  const index = Math.min(projects.length - 1, Math.floor(progress * (projects.length + 1)))
  const active = projects[index]
  // One scroll unit per project, plus one extra unit that only holds the
  // last project on screen and then fades the section out. Without that
  // reserve, the last project finishes revealing at the same moment the
  // exit fade starts.
  const totalUnits = projects.length + 1
  const scrollUnits = progress * totalUnits
  // local progress inside the active project's scroll segment
  const local = Math.max(0, Math.min(1, scrollUnits - index))
  // Each content element gets its own staggered fade in/out.
  const isLast = index === projects.length - 1
  const fadeOutFactor = isLast || local <= 0.84 ? 1 : Math.max(0, 1 - (local - 0.84) / 0.16)
  const elementFade = (delay) => {
    const start = 0.08 + delay
    const fadeIn = Math.max(0, Math.min(1, (local - start) / 0.22))
    return Math.min(fadeIn, fadeOutFactor)
  }
  const titleProgress = Math.max(0, Math.min(1, (local - 0.05) / 0.4)) * fadeOutFactor
  const imageReveal = Math.max(0, Math.min(1, (local - 0.12) / 0.38)) * fadeOutFactor
  // Leaving the section: progress bar hides first, then the whole
  // section fades out after scrolling well past the last project.
  const exitStart = projects.length + 0.35
  const barOpacity = scrollUnits > exitStart ? Math.max(0, 1 - (scrollUnits - exitStart) / 0.2) : 1
  const sectionFadeStart = projects.length + 0.55
  const sectionOpacity = scrollUnits > sectionFadeStart ? Math.max(0, 1 - (scrollUnits - sectionFadeStart) / 0.45) : 1

  useEffect(() => {
    progressRef.current = 0
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: () => `+=${window.innerHeight * (projects.length + 1)}`,
      pin: true,
      scrub: 0.5,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        progressRef.current = self.progress
        setProgress(self.progress)
      },
    })
    return () => { trigger.kill(true); ScrollTrigger.refresh() }
  }, [projects])

  // External silver dots gather around the project frame, then disperse.
  useEffect(() => {
    const canvas = canvasRef.current
    const frame = frameRef.current
    if (!canvas || !frame) return
    const ctx = canvas.getContext("2d")
    const silver = getComputedStyle(document.documentElement).getPropertyValue("--silver").trim() || "#C7CEDA"
    let raf
    let w = 0
    let h = 0
    let dots = []

    const build = () => {
      const rect = frame.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = rect.width + 240
      h = rect.height + 240
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const COUNT = 1100
      dots = Array.from({ length: COUNT }, () => {
        // target: halo ring around the frame rectangle
        const side = Math.floor(Math.random() * 4)
        const u = Math.random()
        const pad = 120
        const fw = w - pad * 2
        const fh = h - pad * 2
        const spread = (Math.random() - 0.5) * 130
        let tx, ty
        if (side === 0) { tx = pad + u * fw; ty = pad + spread }
        else if (side === 1) { tx = pad + u * fw; ty = pad + fh + spread }
        else if (side === 2) { tx = pad + spread; ty = pad + u * fh }
        else { tx = pad + fw + spread; ty = pad + u * fh }
        return {
          tx, ty,
          angle: Math.random() * Math.PI * 2,
          dist: 160 + Math.random() * 480,
          r: Math.random() * 1.6 + 0.5,
          a: Math.random() * 0.6 + 0.25,
          tw: Math.random() * Math.PI * 2,
        }
      })
    }
    build()
    window.addEventListener("resize", build)

    const draw = (time) => {
      ctx.clearRect(0, 0, w, h)
      const t = time * 0.001
      const p = progressRef.current
      const units = p * (projects.length + 1)
      const i = Math.min(projects.length - 1, Math.floor(units))
      const lp = Math.max(0, Math.min(1, units - i))
      const isLastDot = i === projects.length - 1
      const form = lp < 0.45 ? lp / 0.45 : !isLastDot && lp > 0.82 ? Math.max(0, 1 - (lp - 0.82) / 0.18) : 1
      const eased = 1 - Math.pow(1 - form, 3)
      const alpha = lp > 0.5 ? Math.max(0.25, 1 - (lp - 0.5) / 0.32) : 1
      for (const d of dots) {
        const spread = (1 - eased) * d.dist
        const x = d.tx + Math.cos(d.angle) * spread + Math.sin(t * 0.8 + d.tw) * 3
        const y = d.ty + Math.sin(d.angle) * spread + Math.cos(t * 0.7 + d.tw) * 3
        ctx.globalAlpha = alpha * d.a * (0.4 + eased * 0.6)
        ctx.fillStyle = silver
        ctx.beginPath()
        ctx.arc(x, y, d.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", build) }
  }, [projects])

  const segmentProgress = (i) => Math.max(0, Math.min(1, scrollUnits - i))

  return (
    <section ref={sectionRef} className="relative flex min-h-dvh flex-col overflow-hidden px-5 pb-8 pt-24 md:px-10" id="projects" style={{ opacity: sectionOpacity }}>
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] md:gap-4 md:text-xs md:tracking-[0.3em] text-white md:text-sm">
            <span aria-hidden="true" className="inline-block h-px w-6 bg-white/70 md:w-10" />
            {heading}
          </p>
          <p className="mt-2 ps-14 text-xs font-normal tracking-[0.3em] text-white/50 md:text-sm">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </p>
        </div>
        {showViewAll && (
          <button
            type="button"
            onClick={() => {
              // Tear down every pin/animation before leaving, otherwise
              // GSAP's pin-spacer fights React and the page goes black.
              ScrollTrigger.getAll().forEach((trigger) => trigger.kill(true))
              window.__lenis?.scrollTo(0, { immediate: true })
              window.scrollTo(0, 0)
              navigate("/projects")
            }}
            className="whitespace-nowrap rounded-full border border-white/30 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] md:px-6 md:py-3 md:text-[11px] md:tracking-[0.22em] text-white transition hover:border-silver hover:text-silver-bright md:text-xs"
          >
            View All Projects
          </button>
        )}
      </div>

      <div className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-[36%_64%]">
        <div key={active.id} className="relative z-10 order-2 lg:order-1">
          <h3 className="text-4xl font-normal uppercase leading-[1.05] tracking-tight md:text-6xl">
            {active.title.split("").map((ch, ci, arr) => {
              const cp = Math.max(0, Math.min(1, titleProgress * 1.4 - (ci / arr.length) * 0.4))
              return (
                <span
                  key={ci}
                  style={{
                    color: `rgba(255,255,255,${0.06 + cp * 0.94})`,
                    textShadow: cp > 0.05 && cp < 0.95 ? "0 0 18px rgb(var(--silver-rgb) / 0.65)" : "none",
                  }}
                >
                  {ch}
                </span>
              )
            })}
          </h3>
          <p
            className="mt-4 text-xs font-normal uppercase tracking-[0.3em] text-white/45"
            style={{ opacity: elementFade(0.12), transform: `translateY(${(1 - elementFade(0.12)) * 18}px)` }}
          >
            {active.categories?.join(" · ")}
          </p>
          <p
            className="mt-5 max-w-md text-base font-normal leading-relaxed text-white/60 md:text-lg"
            style={{ opacity: elementFade(0.2), transform: `translateY(${(1 - elementFade(0.2)) * 18}px)` }}
          >
            {active.description}
          </p>
          {active.links?.live && active.links.live !== "#" && (
            <a
              href={active.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block border-b border-white/50 pb-1 text-xs font-medium uppercase tracking-[0.25em] text-white transition hover:border-silver hover:text-silver-bright"
              style={{ opacity: elementFade(0.28), transform: `translateY(${(1 - elementFade(0.28)) * 18}px)` }}
            >
              Visit Site
            </a>
          )}
        </div>

        <div ref={frameRef} className="relative order-1 h-[44vh] lg:order-2 lg:h-[66vh]">
          <img
            key={active.id}
            src={active.screenshot || active.profileImage}
            alt={active.title}
            draggable="false"
            className="absolute inset-0 h-full w-full rounded-xl object-cover object-top"
            style={{
              opacity: imageReveal,
              clipPath: `inset(${(1 - imageReveal) * 6}% ${(1 - imageReveal) * 4}% round 12px)`,
              transform: `scale(${1.04 - imageReveal * 0.04})`,
            }}
          />
          <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute -inset-[120px] h-[calc(100%+240px)] w-[calc(100%+240px)]" />
        </div>
      </div>

      <div className="relative z-10 grid gap-4 transition-opacity" style={{ gridTemplateColumns: `repeat(${projects.length}, 1fr)`, opacity: barOpacity }}>
        {projects.map((p, i) => (
          <div key={p.id}>
            <div className="h-px w-full bg-white/20">
              <div className="h-px bg-white" style={{ width: `${segmentProgress(i) * 100}%` }} />
            </div>
            <p className={`mt-2 truncate text-[10px] font-normal uppercase tracking-[0.2em] md:text-xs ${i === index ? "text-white" : "text-white/35"}`}>
              {String(i + 1).padStart(2, "0")} <span className="ms-2">{p.title}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
export default SelectedWork
