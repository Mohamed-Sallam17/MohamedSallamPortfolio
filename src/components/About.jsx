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
      // Giant faint ABOUT word drifts and sharpens as you scroll in,
      // and reverses when you scroll back up.
      gsap.fromTo(".about-giant",
        { opacity: 0, x: -90, filter: "blur(14px)" },
        {
          opacity: 1, x: 0, filter: "blur(0px)", duration: 1.2, ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        })
      gsap.to(".about-giant", {
        xPercent: 6, ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      })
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
      gsap.fromTo(".about-chip",
        { opacity: 0, y: 22 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-chips",
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden px-5 py-24 md:px-10 md:py-32" id="about">
      <h2
        aria-label="About"
        className="about-giant select-none text-[22vw] font-semibold uppercase leading-[0.85] tracking-tight text-white/10 will-change-transform lg:text-[17vw]"
      >
        About
      </h2>

      <p
        ref={textRef}
        className="mx-auto mt-16 max-w-4xl text-center text-[clamp(1.35rem,3vw,2.4rem)] font-medium uppercase leading-snug tracking-wide text-white md:mt-24"
      >
        {TEXT.split("").map((ch, i) => (
          <span key={i} className="about-char">{ch}</span>
        ))}
      </p>

      <div className="about-chips mt-14 flex flex-wrap justify-center gap-2">
        {["Salla", "Zid", "Shopify", "WooCommerce", "WordPress", "Elementor", "ACF", "React", "Next.js"].map((s) => (
          <span key={s} className="about-chip rounded-full border border-[#C9A227]/40 px-4 py-2 text-sm text-[#E8C766]">{s}</span>
        ))}
      </div>
    </section>
  )
}
export default About
