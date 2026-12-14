import { useEffect, useRef } from "react"
import Matter from "matter-js"

const WORDS = ["HTML", "CSS", "JS", "React", "Next JS", "Tailwind CSS", "Elementor", "ACF", "Woocommerce", "Wordpress", "Salla", "Zid", "Shopify", "GSAP"]

// Matter.js pile: platform words fall, stack up, and can be dragged/thrown.
function PhysicsPile() {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext("2d")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let engine, raf, bodies = [], mouseConstraint, started = false
    let w = 0, h = 340

    const silver = getComputedStyle(document.documentElement).getPropertyValue("--silver").trim() || "#C7CEDA"
    const silverBright = getComputedStyle(document.documentElement).getPropertyValue("--silver-bright").trim() || "#EDF1F7"

    const build = () => {
      const rect = wrap.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6)
      w = rect.width
      h = 340
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      engine = Matter.Engine.create()
      engine.gravity.y = 1.2
      const walls = [
        Matter.Bodies.rectangle(w / 2, h + 30, w * 2, 60, { isStatic: true }),
        Matter.Bodies.rectangle(-30, h / 2, 60, h * 3, { isStatic: true }),
        Matter.Bodies.rectangle(w + 30, h / 2, 60, h * 3, { isStatic: true }),
      ]
      Matter.Composite.add(engine.world, walls)

      const fontSize = Math.min(30, Math.max(19, w / 42))
      bodies = WORDS.map((word) => {
        ctx.font = `600 ${fontSize}px Kanit, sans-serif`
        const tw = ctx.measureText(word).width + 44
        const body = Matter.Bodies.rectangle(
          70 + Math.random() * (w - 140),
          -Math.random() * h * 0.9 - 40,
          tw, fontSize * 1.9,
          { restitution: 0.35, friction: 0.55, frictionAir: 0.01, angle: (Math.random() - 0.5) * 0.8, chamfer: { radius: fontSize } }
        )
        body.plugin.word = word
        body.plugin.fontSize = fontSize
        body.plugin.tw = tw
        return body
      })
      Matter.Composite.add(engine.world, bodies)

      const mouse = Matter.Mouse.create(canvas)
      mouse.pixelRatio = dpr
      mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse,
        constraint: { stiffness: 0.35, damping: 0.08, render: { visible: false } },
      })
      Matter.Composite.add(engine.world, mouseConstraint)
      // let the page keep scrolling over the canvas on touch
      mouse.element.removeEventListener("mousewheel", mouse.mousewheel)
      mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel)
    }

    const draw = () => {
      Matter.Engine.update(engine, 1000 / 60)
      ctx.clearRect(0, 0, w, h)
      for (const body of bodies) {
        const { word, fontSize, tw } = body.plugin
        const bh = fontSize * 1.9
        ctx.save()
        ctx.translate(body.position.x, body.position.y)
        ctx.rotate(body.angle)
        ctx.beginPath()
        ctx.roundRect(-tw / 2, -bh / 2, tw, bh, bh / 2)
        ctx.fillStyle = "rgba(226,232,240,0.06)"
        ctx.fill()
        ctx.strokeStyle = silver
        ctx.globalAlpha = 0.55
        ctx.lineWidth = 1.2
        ctx.stroke()
        ctx.globalAlpha = 1
        ctx.fillStyle = silverBright
        ctx.font = `600 ${fontSize}px Kanit, sans-serif`
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(word, 0, 1)
        ctx.restore()
      }
      raf = requestAnimationFrame(draw)
    }

    const start = () => {
      if (started) return
      started = true
      build()
      if (!reduced) raf = requestAnimationFrame(draw)
      else { Matter.Engine.update(engine, 1000 / 60); draw() }
    }
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) start() },
      { threshold: 0.25 }
    )
    observer.observe(wrap)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
      if (engine) {
        Matter.Engine.clear(engine)
        Matter.Composite.clear(engine.world, false)
      }
    }
  }, [])

  return (
    <div ref={wrapRef} className="relative mt-16">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.35em] text-white/35">
        Drag them around
      </p>
      <canvas ref={canvasRef} className="block h-[340px] w-full cursor-grab active:cursor-grabbing" aria-hidden="true" />
    </div>
  )
}

export default PhysicsPile
