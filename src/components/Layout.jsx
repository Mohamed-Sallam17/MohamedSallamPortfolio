import { useEffect, useLayoutEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import Footer from "./Footer"
import Header from "./Header"
import ParticleField from "./ParticleField"

gsap.registerPlugin(ScrollTrigger, SplitText)

function Layout() {
  const location = useLocation()

  // Navigating from the pinned horizontal slider keeps a deep scroll
  // position, which made /projects look empty. Reset before paint.
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual"
    }
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" })
      return
    }
    const scrollToHash = () => {
      document.querySelector(location.hash)?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
    const raf = window.requestAnimationFrame(scrollToHash)
    const timer = window.setTimeout(scrollToHash, 120)
    return () => {
      window.cancelAnimationFrame(raf)
      window.clearTimeout(timer)
    }
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" })
    }
    if (location.pathname === "/projects") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const splits = []
    const ctx = gsap.context(() => {
      // Sections rise up to meet you as you scroll down (and reverse on the way back).
      gsap.utils.toArray("[data-reveal]").forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 110, scale: 0.975, filter: "blur(10px)" },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.05,
            ease: "power3.out",
            clearProps: "opacity,transform,filter",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        )
      })

      // Premium SplitText heading reveals, character by character.
      gsap.utils.toArray("[data-split]").forEach((heading) => {
        const split = SplitText.create(heading, {
          type: "chars,words,lines",
          mask: "lines",
          charsClass: "split-char",
          linesClass: "split-line",
        })
        splits.push(split)
        gsap.fromTo(
          split.chars,
          { yPercent: 115, rotateX: -50, opacity: 0 },
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.018,
            ease: "power4.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        )
      })
    })

    const refresh = window.setTimeout(() => {
      ScrollTrigger.refresh()
      if (!location.hash && window.scrollY > 4 && location.pathname === "/projects") {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" })
      }
    }, 350)

    return () => {
      window.clearTimeout(refresh)
      ctx.revert()
      splits.forEach((split) => split.revert())
      ScrollTrigger.refresh()
    }
  }, [location.pathname, location.hash])

  return (
    <div className="relative flex min-h-screen flex-col bg-black">
      <ParticleField />
      <Header />
      <main className="relative z-10 flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
