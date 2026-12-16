import { useEffect, useRef } from "react"

// White dot cursor with mix-blend-difference, so it inverts over any color.
// Grows with a "Scroll" label over archive frames (data-cursor="scroll").
function CustomCursor() {
  const dotRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return
    const dot = dotRef.current
    const label = labelRef.current
    document.documentElement.classList.add("custom-cursor")
    let x = -100, y = -100, tx = -100, ty = -100, raf
    const move = (e) => { tx = e.clientX; ty = e.clientY }
    const over = (e) => {
      const scroll = e.target.closest?.("[data-cursor='scroll']")
      const link = e.target.closest?.("a, button")
      dot.style.width = scroll ? "76px" : link ? "44px" : "14px"
      dot.style.height = scroll ? "76px" : link ? "44px" : "14px"
      // Plain white/black only — no color inversion over images.
      // White on dark, black on light or over images, white Scroll circle on frames.
      dot.style.mixBlendMode = "normal"
      const under = document.elementFromPoint(e.clientX, e.clientY)
      const overImage = under?.tagName === "IMG"
      let light = false
      let node = under
      while (node && node !== document.body) {
        const bg = getComputedStyle(node).backgroundColor
        const m = bg.match(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/)
        if (m && (m[4] === undefined || Number(m[4]) > 0.4)) {
          light = (0.299 * m[1] + 0.587 * m[2] + 0.114 * m[3]) > 150
          break
        }
        node = node.parentElement
      }
      dot.style.backgroundColor = scroll ? "#ffffff" : overImage || light ? "#000000" : "#ffffff"
      dot.style.border = scroll ? "none" : overImage || light ? "1.5px solid #ffffff" : "1.5px solid rgba(0,0,0,0.35)"
      label.style.opacity = scroll ? "1" : "0"
    }
    const loop = () => {
      x += (tx - x) * 0.22
      y += (ty - y) * 0.22
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener("mousemove", move)
    window.addEventListener("mouseover", over)
    raf = requestAnimationFrame(loop)
    return () => {
      document.documentElement.classList.remove("custom-cursor")
      window.removeEventListener("mousemove", move)
      window.removeEventListener("mouseover", over)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[10001] hidden items-center justify-center rounded-full bg-white transition-[width,height] duration-300 ease-out md:flex"
      style={{ width: 14, height: 14 }}
    >
      <span ref={labelRef} className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black opacity-0 transition-opacity duration-200">
        Scroll
      </span>
    </div>
  )
}

export default CustomCursor
