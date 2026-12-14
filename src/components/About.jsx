import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
const TEXT = "I build e-commerce stores and websites that are ready to sell, and I use AI tools to work faster without letting the quality slip. Right now I'm building stores on Salla, Zid, Shopify and WooCommerce, corporate websites on WordPress, and custom React and Next.js experiences."

function About() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      // Paragraph reveals character by character with the scroll.
      gsap.fromTo(textRef.current.querySelectorAll(".about-char"),
        { opacity: 0.07 },
        {
          opacity: 1, stagger: 0.01, ease: "none",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 88%",
            end: "bottom 45%",
            scrub: true,
          },
        })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden px-5 py-24 md:px-10 md:py-32" id="about">

      <p
        ref={textRef}
        className="mx-auto max-w-4xl text-center text-[clamp(1.35rem,3vw,2.4rem)] font-medium uppercase leading-snug tracking-wide text-white"
      >
        {TEXT.split("").map((ch, i) => (
          <span key={i} className="about-char">{ch}</span>
        ))}
      </p>

    </section>
  )
}
export default About
