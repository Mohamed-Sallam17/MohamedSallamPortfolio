import { useEffect, useRef } from "react"

// Liquid blob made of dots: waves through the shape, dots swell near the cursor.
function LiquidDots({ className = "" }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf
    let mouse = { x: -9999, y: -9999 }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener("resize", resize)

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    const onLeave = () => { mouse = { x: -9999, y: -9999 } }
    canvas.addEventListener("pointermove", onMove)
    canvas.addEventListener("pointerleave", onLeave)

    const draw = (time) => {
      const rect = canvas.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      ctx.clearRect(0, 0, w, h)
      const cx = w / 2
      const cy = h / 2
      const baseR = Math.min(w, h) * 0.42
      const gap = Math.max(13, Math.min(w, h) / 30)
      const t = reduced ? 0 : time * 0.001

      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          const dx = x - cx
          const dy = y - cy
          const dist = Math.hypot(dx, dy)
          const angle = Math.atan2(dy, dx)
          // Liquid edge: radius breathes with layered sine waves
          const edge = baseR * (1 + 0.13 * Math.sin(angle * 3 + t * 1.4) + 0.08 * Math.sin(angle * 5 - t * 2.1) + 0.05 * Math.sin(angle * 2 + t * 0.8))
          if (dist > edge) continue
          const depth = 1 - dist / edge
          const mDist = Math.hypot(x - mouse.x, y - mouse.y)
          const swell = Math.max(0, 1 - mDist / 130)
          const wave = 0.5 + 0.5 * Math.sin(dist * 0.045 - t * 2.6)
          const r = 1 + depth * 2.6 + wave * 1.1 + swell * 4.2
          const px = x + (swell > 0 ? ((x - mouse.x) / (mDist || 1)) * swell * 10 : 0)
          const py = y + (swell > 0 ? ((y - mouse.y) / (mDist || 1)) * swell * 10 : 0)
          const red = Math.round(131 + depth * 124)
          ctx.beginPath()
          ctx.arc(px, py, r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${red}, ${Math.round(swell * 30)}, ${Math.round(swell * 30)}, ${0.35 + depth * 0.65})`
          ctx.fill()
        }
      }
      if (!reduced) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}

export default LiquidDots
