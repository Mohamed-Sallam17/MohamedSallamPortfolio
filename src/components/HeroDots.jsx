import { useEffect, useRef } from "react"

// Canvas of many silver dots that gather into a rotating circle shape in the
// hero background, keep moving along it, and disperse near the mouse.
function HeroDots() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    const silverRgb = getComputedStyle(document.documentElement).getPropertyValue("--silver-rgb").trim() || "199 206 218"
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf
    let w = 0
    let h = 0
    let dots = []
    const mouse = { x: -9999, y: -9999 }

    const build = () => {
      const rect = canvas.parentElement.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6)
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const COUNT = Math.min(1800, Math.floor(w * 1.6))
      dots = Array.from({ length: COUNT }, (_, i) => {
        // Each dot owns a slot on the circle: angle + ring band.
        const angle = (i / COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.05
        const band = Math.random()
        // mostly on the ring outline, some filling inside
        const radiusFactor = band < 0.72
          ? 0.9 + Math.random() * 0.16
          : Math.sqrt(Math.random()) * 0.88
        return {
          angle,
          radiusFactor,
          speed: 0.02 + Math.random() * 0.05,
          x: Math.random() * w,
          y: Math.random() * h,
          vx: 0, vy: 0,
          r: Math.random() * 1.5 + 0.5,
          a: Math.random() * 0.55 + 0.22,
          tw: Math.random() * Math.PI * 2,
        }
      })
    }

    build()
    window.addEventListener("resize", build)
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }
    window.addEventListener("pointermove", onMove)
    canvas.parentElement.addEventListener("pointerleave", onLeave)

    const draw = (time) => {
      ctx.clearRect(0, 0, w, h)
      const t = time * 0.001
      const cx = w / 2
      const cy = h / 2
      const baseR = Math.min(w, h) * 0.38

      for (const d of dots) {
        // the shape keeps moving: dots travel around the circle and
        // the ring breathes with a travelling wave
        const angle = d.angle + t * d.speed
        const wave = 1 + Math.sin(angle * 3 + t * 0.9) * 0.045
        const hx = cx + Math.cos(angle) * baseR * d.radiusFactor * wave
        const hy = cy + Math.sin(angle) * baseR * d.radiusFactor * wave

        d.vx += (hx - d.x) * 0.028
        d.vy += (hy - d.y) * 0.028

        const dx = d.x - mouse.x
        const dy = d.y - mouse.y
        const dist = Math.hypot(dx, dy)
        if (dist < 170 && dist > 0.1) {
          const force = (1 - dist / 170) * 1.9
          d.vx += (dx / dist) * force
          d.vy += (dy / dist) * force
        }

        d.vx *= 0.87
        d.vy *= 0.87
        d.x += d.vx
        d.y += d.vy

        const alpha = d.a * (0.7 + 0.3 * Math.sin(t * 1.2 + d.tw))
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgb(${silverRgb} / ${alpha})`
        ctx.fill()
      }
      if (!reduced) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", build)
      window.removeEventListener("pointermove", onMove)
      canvas.parentElement?.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}

export default HeroDots
