import { useEffect, useRef } from "react"

// Canvas of gold dots that gather into a soft blob in the hero background
// and disperse when the mouse comes close, then gather back together.
function HeroDots() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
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

      // Dots gather into a wide soft ellipse behind the hero words.
      const cx = w / 2
      const cy = h / 2
      const rx = Math.min(w * 0.42, 620)
      const ry = Math.min(h * 0.34, 320)
      const COUNT = Math.min(900, Math.floor(w * 0.9))
      dots = Array.from({ length: COUNT }, () => {
        const angle = Math.random() * Math.PI * 2
        const radius = Math.sqrt(Math.random())
        const hx = cx + Math.cos(angle) * radius * rx
        const hy = cy + Math.sin(angle) * radius * ry
        return {
          hx, hy,
          x: hx + (Math.random() - 0.5) * w * 0.7,
          y: hy + (Math.random() - 0.5) * h * 0.7,
          vx: 0, vy: 0,
          r: Math.random() * 1.4 + 0.5,
          a: Math.random() * 0.5 + 0.18,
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
      for (const d of dots) {
        // spring back home so the dots gather together
        d.vx += (d.hx - d.x) * 0.02
        d.vy += (d.hy - d.y) * 0.02
        // disperse away from the mouse
        const dx = d.x - mouse.x
        const dy = d.y - mouse.y
        const dist = Math.hypot(dx, dy)
        if (dist < 160 && dist > 0.1) {
          const force = (1 - dist / 160) * 1.6
          d.vx += (dx / dist) * force
          d.vy += (dy / dist) * force
        }
        d.vx *= 0.88
        d.vy *= 0.88
        d.x += d.vx + Math.sin(t * 0.7 + d.tw) * 0.12
        d.y += d.vy + Math.cos(t * 0.6 + d.tw) * 0.12
        const alpha = d.a * (0.7 + 0.3 * Math.sin(t * 1.1 + d.tw))
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201, 162, 39, ${alpha})`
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
