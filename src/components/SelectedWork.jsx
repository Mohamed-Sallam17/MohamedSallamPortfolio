import { useEffect, useMemo, useRef, useState } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import projectData from "../projects-data/projectsData.json"

gsap.registerPlugin(ScrollTrigger)

// Sample an image into colored dots that form its shape.
function sampleImage(src, targetW, targetH) {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      const cols = 130
      const rows = Math.max(40, Math.round(cols * (targetH / targetW)))
      const off = document.createElement("canvas")
      off.width = cols
      off.height = rows
      const octx = off.getContext("2d")
      // cover-crop the screenshot into the sampling grid
      const scale = Math.max(cols / img.width, rows / img.height)
      const dw = img.width * scale
      const dh = img.height * scale
      octx.drawImage(img, (cols - dw) / 2, 0, dw, dh)
      let data
      try {
        data = octx.getImageData(0, 0, cols, rows).data
      } catch {
        resolve([])
        return
      }
      const dots = []
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4
          dots.push({
            tx: (x / cols) * targetW,
            ty: (y / rows) * targetH,
            color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`,
            seed: Math.random(),
            angle: Math.random() * Math.PI * 2,
            dist: 120 + Math.random() * 420,
          })
        }
      }
      resolve(dots)
    }
    img.onerror = () => resolve([])
    img.src = src
  })
}

function SelectedWork() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const frameRef = useRef(null)
  const progressRef = useRef(0)
  const samplesRef = useRef({})
  const [index, setIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  const projects = useMemo(() => {
    const visible = projectData.filter((p) => !p.hidden && !p.disabled)
    const featured = visible.filter((p) => p.featured)
    const rest = visible.filter((p) => !p.featured)
    return [...featured, ...rest].slice(0, 5)
  }, [])
  const active = projects[index]
  // local progress inside the active project's scroll segment
  const local = Math.max(0, Math.min(1, progress * projects.length - index))
  // content fades in as the shape forms, out as it disperses
  const contentOpacity = local < 0.35 ? local / 0.35 : local > 0.82 ? Math.max(0, 1 - (local - 0.82) / 0.18) : 1
  const imageOpacity = local < 0.45 ? 0 : local < 0.6 ? (local - 0.45) / 0.15 : local > 0.85 ? Math.max(0, 1 - (local - 0.85) / 0.15) : 1

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: () => `+=${window.innerHeight * projects.length}`,
      pin: true,
      scrub: 0.5,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        progressRef.current = self.progress
        setProgress(self.progress)
        const i = Math.min(projects.length - 1, Math.floor(self.progress * projects.length))
        setIndex((prev) => (prev === i ? prev : i))
      },
    })
    return () => { trigger.kill(); ScrollTrigger.refresh() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Particle canvas: dots gather into the project image, then disperse.
  useEffect(() => {
    const canvas = canvasRef.current
    const frame = frameRef.current
    if (!canvas || !frame) return
    const ctx = canvas.getContext("2d")
    let raf
    let w = 0
    let h = 0

    const resize = () => {
      const rect = frame.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      samplesRef.current = {}
    }
    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const p = progressRef.current
      const i = Math.min(projects.length - 1, Math.floor(p * projects.length))
      const lp = Math.max(0, Math.min(1, p * projects.length - i))
      const project = projects[i]
      const src = project.screenshot || project.profileImage

      if (!samplesRef.current[project.id]) {
        samplesRef.current[project.id] = []
        sampleImage(src, w, h).then((dots) => { samplesRef.current[project.id] = dots })
      }
      const dots = samplesRef.current[project.id]

      // form 0→0.5, hold, disperse 0.82→1
      const form = lp < 0.5 ? lp / 0.5 : lp > 0.82 ? Math.max(0, 1 - (lp - 0.82) / 0.18) : 1
      const eased = 1 - Math.pow(1 - form, 3)
      const dotAlpha = form <= 0 ? 0 : lp > 0.55 && lp < 0.82 ? Math.max(0, 1 - (lp - 0.55) / 0.27) : 1

      if (dots.length && dotAlpha > 0.01) {
        const size = Math.max(2.2, w / 130)
        for (const d of dots) {
          const spread = (1 - eased) * d.dist
          const x = d.tx + Math.cos(d.angle) * spread
          const y = d.ty + Math.sin(d.angle) * spread - (1 - eased) * 40
          ctx.globalAlpha = dotAlpha * (0.35 + eased * 0.65)
          ctx.fillStyle = d.color
          ctx.beginPath()
          ctx.arc(x, y, size * (0.6 + d.seed * 0.5), 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = 1
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const segmentProgress = (i) => Math.max(0, Math.min(1, progress * projects.length - i))

  return (
    <section ref={sectionRef} className="relative flex min-h-dvh flex-col overflow-hidden px-5 pb-8 pt-24 md:px-10" id="projects">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.3em] text-white md:text-sm">
            <span aria-hidden="true" className="inline-block h-px w-10 bg-white/70" />
            Selected Work
          </p>
          <p className="mt-2 ps-14 text-xs font-normal tracking-[0.3em] text-white/50 md:text-sm">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </p>
        </div>
        <Link
          to="/projects"
          className="rounded-full border border-white/30 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-white transition hover:border-[#C9A227] hover:text-[#E8C766] md:text-xs"
        >
          View All Projects
        </Link>
      </div>

      <div className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-[36%_64%]">
        <div
          key={active.id}
          className="relative z-10 order-2 lg:order-1"
          style={{ opacity: contentOpacity, transform: `translateY(${(1 - contentOpacity) * 26}px)` }}
        >
          <h3 className="text-4xl font-normal uppercase leading-[1.05] tracking-tight text-white md:text-6xl">
            {active.title}
          </h3>
          <p className="mt-4 text-xs font-normal uppercase tracking-[0.3em] text-white/45">
            {active.categories?.join(" · ")}
          </p>
          <p className="mt-5 max-w-md text-base font-normal leading-relaxed text-white/60 md:text-lg">
            {active.description}
          </p>
          {active.links?.live && active.links.live !== "#" && (
            <a
              href={active.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block border-b border-white/50 pb-1 text-xs font-medium uppercase tracking-[0.25em] text-white transition hover:border-[#C9A227] hover:text-[#E8C766]"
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
            style={{ opacity: imageOpacity }}
          />
          <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
        </div>
      </div>

      <div className="relative z-10 grid gap-4" style={{ gridTemplateColumns: `repeat(${projects.length}, 1fr)` }}>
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
