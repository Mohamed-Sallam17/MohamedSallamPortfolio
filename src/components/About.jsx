import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
const TEXT = "I'm a frontend and e-commerce developer with more than three years of experience. I build stores on Salla, Zid, Shopify and WooCommerce, corporate websites on WordPress, and custom React and Next.js experiences — clear product pages, smooth checkout, and interfaces that turn visitors into customers. Let's build something incredible together!"

function About() {
  const textRef = useRef(null)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !textRef.current) return
    const chars = textRef.current.querySelectorAll(".about-char")
    const tween = gsap.fromTo(chars, { opacity: 0.08 }, {
      opacity: 1, stagger: 0.01, ease: "none",
      scrollTrigger: { trigger: textRef.current, start: "top 85%", end: "bottom 40%", scrub: true },
    })
    return () => { tween.scrollTrigger?.kill(); tween.kill() }
  }, [])

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-5 py-24 md:px-10" id="about">
      <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[#E8C766]">About</span>
      <h2 data-split className="mt-4 text-center text-[clamp(3rem,11vw,150px)] font-black uppercase leading-none tracking-tight text-white">
        About Me
      </h2>
      <p ref={textRef} className="mt-12 max-w-3xl text-center text-[clamp(1.15rem,2.4vw,1.7rem)] font-medium leading-relaxed text-white">
        {TEXT.split("").map((ch, i) => <span key={i} className="about-char">{ch}</span>)}
      </p>
      <div className="mt-12 flex flex-wrap justify-center gap-2">
        {["Salla", "Zid", "Shopify", "WooCommerce", "WordPress", "Elementor", "ACF", "React", "Next.js"].map((s) => (
          <span key={s} className="rounded-full border border-[#C9A227]/40 px-4 py-2 text-sm text-[#E8C766]">{s}</span>
        ))}
      </div>
    </section>
  )
}
export default About
