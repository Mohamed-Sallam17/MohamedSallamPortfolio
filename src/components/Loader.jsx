import { useEffect, useRef, useState } from "react"
import Matter from "matter-js"

const NAME = "MOHAMEDSALLAM"

function Loader() {
  const [visible, setVisible] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!visible) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6)
    const w = window.innerWidth
    const h = window.innerHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const silver = getComputedStyle(document.documentElement)
      .getPropertyValue("--silver").trim() || "#C7CEDA"
    const silverBright = getComputedStyle(document.documentElement)
      .getPropertyValue("--silver-bright").trim() || "#EDF1F7"

    const engine = Matter.Engine.create()
    engine.gravity.y = 1.05
    const floorY = h - Math.max(70, h * 0.12)
    const walls = [
      Matter.Bodies.rectangle(w / 2, floorY + 30, w * 2, 60, { isStatic: true }),
      Matter.Bodies.rectangle(-30, h / 2, 60, h * 2, { isStatic: true }),
      Matter.Bodies.rectangle(w + 30, h / 2, 60, h * 2, { isStatic: true }),
    ]
    Matter.Composite.add(engine.world, walls)

    const size = Math.min(150, Math.max(72, w / 9))
    const letters = []
    // All letters start falling from the first second, scattered randomly
    // across the width at different heights so they rain down in a pile.
    NAME.split("").forEach((ch, i) => {
      const x = w / 2 + (i - (NAME.length - 1) / 2) * (size * 0.66)
      const y = -size - i * 26
      const body = Matter.Bodies.rectangle(x, y, size * 0.72, size * 0.95, {
        restitution: 0.42,
        friction: 0.6,
        frictionAir: 0.008,
        angle: (Math.random() - 0.5) * 1.1,
        chamfer: { radius: 10 },
      })
      body.plugin.letter = ch
      letters.push(body)
    })
    Matter.Composite.add(engine.world, letters)

    let raf
    const started = performance.now()
    const DURATION = 3600
    const draw = (now) => {
      Matter.Engine.update(engine, 1000 / 60)
      ctx.clearRect(0, 0, w, h)
      // floor line
      ctx.strokeStyle = "rgba(199,206,218,0.25)"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(w * 0.12, floorY)
      ctx.lineTo(w * 0.88, floorY)
      ctx.stroke()

      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.font = `600 ${size}px Kanit, sans-serif`
      for (const body of letters) {
        ctx.save()
        ctx.translate(body.position.x, body.position.y)
        ctx.rotate(body.angle)
        ctx.fillStyle = silverBright
        ctx.shadowColor = silver
        ctx.shadowBlur = 14
        ctx.fillText(body.plugin.letter, 0, 2)
        ctx.restore()
      }

      if (!draw.scrambled && now - started > DURATION * 0.62) {
        draw.scrambled = true
        for (const body of letters) {
          Matter.Body.setVelocity(body, {
            x: (Math.random() - 0.5) * 16,
            y: -6 - Math.random() * 9,
          })
          Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.35)
        }
      }
      const pct = Math.min(100, Math.round(((now - started) / DURATION) * 100))
      setProgress((prev) => (prev === pct ? prev : pct))
      if (pct < 100) {
        raf = requestAnimationFrame(draw)
      } else {
        setLeaving(true)
        window.setTimeout(() => setVisible(false), 750)
      }
    }
    raf = requestAnimationFrame(draw)
    const failsafe = window.setTimeout(() => setVisible(false), 5200)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(failsafe)
      Matter.Engine.clear(engine)
      Matter.Composite.clear(engine.world, false)
    }
  }, [visible])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[10000] bg-black transition-all duration-700 ease-in-out ${leaving ? "-translate-y-full opacity-0" : ""}`}
      aria-label="Loading portfolio"
      role="status"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <p className="text-6xl font-semibold tabular-nums tracking-tight text-white md:text-7xl">
          {progress}<span className="text-silver">%</span>
        </p>
        <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.45em] text-white/45">
          Loading
        </p>
        <div className="mx-auto mt-6 h-px w-52 overflow-hidden bg-white/15">
          <div className="h-full bg-silver transition-[width] duration-150" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  )
}

export default Loader
