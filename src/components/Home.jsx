import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import About from "./About"
import Hero from "./Hero"
import Projects from "./Projects"
import Services from "./Services"

gsap.registerPlugin(ScrollTrigger)

function Home() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 56 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: section,
              start: "top 86%",
              once: true,
            },
          }
        )
      })
    })

    return () => {
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [])

  return (
    <>
      <Hero/>
      <About/>
      <Services/>
      <Projects/>
    </>
  )
}

export default Home
