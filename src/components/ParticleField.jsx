import { useEffect, useRef } from "react"

// Fixed gold-dust particle field behind the whole page; mouse stirs it.
function ParticleField() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf, w, h
    let mouse = { x: -9999, y: -9999 }
    const COUNT = Math.min(420, Math.floor(window.innerWidth / 3.2))
    let parts = []
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6)
      w = window.innerWidth; h = window.innerHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      parts = Array.from({ length: COUNT }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.5 + 0.4, a: Math.random() * 0.55 + 0.12,
        tw: Math.random() * Math.PI * 2,
      }))
    }
    resize()
    window.addEventListener("resize", resize)
    const onMove = (e) => { mouse = { x: e.clientX, y: e.clientY } }
    window.addEventListener("pointermove", onMove)
    const draw = (time) => {
      ctx.clearRect(0, 0, w, h)
      const t = time * 0.001
      for (const p of parts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y
        const d = Math.hypot(dx, dy)
        if (d < 130 && d > 0.1) { p.vx += (dx / d) * 0.035; p.vy += (dy / d) * 0.035 }
        p.vx *= 0.985; p.vy *= 0.985
        p.x += p.vx + Math.sin(t * 0.6 + p.tw) * 0.08
        p.y += p.vy - 0.05
        if (p.x < -4) p.x = w + 4; if (p.x > w + 4) p.x = -4
        if (p.y < -4) p.y = h + 4; if (p.y > h + 4) p.y = -4
        const alpha = p.a * (0.65 + 0.35 * Math.sin(t * 1.6 + p.tw))
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201, 162, 39, ${alpha})`; ctx.fill()
      }
      if (!reduced) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", onMove) }
  }, [])
  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
}
export default ParticleField
