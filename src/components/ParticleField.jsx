import { useEffect, useRef } from "react"

// Fixed silver-dust particle field behind the whole page; mouse stirs it.
function ParticleField() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    const silverRgb = getComputedStyle(document.documentElement).getPropertyValue("--silver-rgb").trim() || "199 206 218"
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf, w, h
    let mouse = { x: -9999, y: -9999 }
    const COUNT = Math.min(340, Math.floor(window.innerWidth / 4.2))
    let parts = []
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6)
      w = window.innerWidth; h = window.innerHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      parts = Array.from({ length: COUNT }, () => {
        const hx = Math.random() * w, hy = Math.random() * h
        return {
        x: hx, y: hy,
        vx: (Math.random() - 0.5) * 0.07, vy: (Math.random() - 0.5) * 0.07,
        r: Math.random() * 1.05 + 0.45, a: Math.random() * 0.55 + 0.22,
        tw: Math.random() * Math.PI * 2,
        hx, hy,
      } })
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
        if (d < 150 && d > 0.1) { const f = (1 - d / 150) * 0.55; p.vx += (dx / d) * f; p.vy += (dy / d) * f }
        p.vx += (p.hx - p.x) * 0.012; p.vy += (p.hy - p.y) * 0.012
        p.vx *= 0.9; p.vy *= 0.9
        p.x += p.vx + Math.sin(t * 0.35 + p.tw) * 0.05
        p.y += p.vy + Math.cos(t * 0.3 + p.tw) * 0.05
        if (p.x < -4) p.x = w + 4; if (p.x > w + 4) p.x = -4
        if (p.y < -4) p.y = h + 4; if (p.y > h + 4) p.y = -4
        const alpha = p.a * (0.75 + 0.25 * Math.sin(t * 0.9 + p.tw))
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgb(${silverRgb} / ${alpha})`; ctx.fill()
      }
      if (!reduced) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", onMove) }
  }, [])
  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
}
export default ParticleField
