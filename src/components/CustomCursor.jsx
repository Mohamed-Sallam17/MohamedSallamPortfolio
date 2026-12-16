import { useEffect, useRef } from "react"

// Dot cursor with grayscale inversion: half over white text turns black,
// the other half stays white — black/white only, never colors.
// Grows into a solid white circle with a black "Scroll" label over frames.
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
      dot.style.backgroundColor = scroll ? "#ffffff" : "transparent"
      dot.style.backdropFilter = scroll ? "none" : "grayscale(1) invert(1)"
      dot.style.webkitBackdropFilter = scroll ? "none" : "grayscale(1) invert(1)"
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
      className="pointer-events-none fixed left-0 top-0 z-[10001] hidden items-center justify-center rounded-full transition-[width,height] duration-300 ease-out md:flex"
      style={{ width: 14, height: 14, backdropFilter: "grayscale(1) invert(1)", WebkitBackdropFilter: "grayscale(1) invert(1)" }}
    >
      <span ref={labelRef} className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black opacity-0 transition-opacity duration-200">
        Scroll
      </span>
    </div>
  )
}

export default CustomCursor
