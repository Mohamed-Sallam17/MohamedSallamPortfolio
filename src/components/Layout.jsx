import { useEffect, useLayoutEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import Footer from "./Footer"
import Header from "./Header"
import CustomCursor from "./CustomCursor"
import Lenis from "lenis"

gsap.registerPlugin(ScrollTrigger, SplitText)

function Layout() {
  const location = useLocation()

  // Smooth, slow-feeling scroll across the whole site (Lenis + GSAP sync).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const lenis = new Lenis({ duration: 1.35, smoothWheel: true })
    lenis.on("scroll", ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    window.__lenis = lenis
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])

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
      const target = document.querySelector(location.hash)
      if (target && window.__lenis) window.__lenis.scrollTo(target, { offset: 0 })
      else target?.scrollIntoView({ behavior: "smooth", block: "start" })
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
      <CustomCursor />
      <a
        href="https://wa.me/201006830249?text=Hello%20Mohamed%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 left-6 z-[9998] flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-black text-white shadow-[0_10px_35px_rgba(0,0,0,0.65)] transition hover:scale-105 hover:border-silver"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
      </a>

      <Header />
      <main className="relative z-10 flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
