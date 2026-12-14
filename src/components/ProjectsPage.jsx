import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import PortfolioTabs from "./PortfolioTabs"

function ProjectsPage() {
  const headRef = useRef(null)
  useEffect(() => {
    window.scrollTo({ top: 0 })
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(".projects-word",
        { opacity: 0, y: 70, filter: "blur(20px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.05, stagger: 0.16, ease: "power3.out" })
      gsap.fromTo(".projects-fade",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.35, stagger: 0.12, ease: "power3.out" })
    }, headRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="relative overflow-hidden px-5 pb-8 pt-32 md:px-10 md:pt-40">
      <div ref={headRef}>
        <div className="flex items-start justify-between gap-6">
          <p className="projects-fade flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] md:gap-4 md:text-xs md:tracking-[0.3em] text-white/70 md:text-sm">
            <span aria-hidden="true" className="inline-block h-px w-6 bg-white/60 md:w-10" />
            Portfolio
          </p>
          <Link
            to="/"
            className="projects-fade whitespace-nowrap rounded-full border border-white/30 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] md:px-6 md:py-3 md:text-[11px] md:tracking-[0.22em] text-white transition hover:border-silver hover:text-silver-bright md:text-xs"
          >
            Back to Home
          </Link>
        </div>

        <h1 className="mt-10 font-semibold uppercase leading-[0.95] tracking-tight text-white">
          <span className="projects-word block text-[15vw] lg:text-[11vw]">All</span>
          <span className="projects-word block text-right text-[15vw] lg:text-[11vw]">Projects</span>
        </h1>

        <p className="projects-fade mt-10 max-w-xl text-lg font-normal leading-relaxed text-white/55 md:text-xl">
          Browse WordPress websites, Salla &amp; Zid stores, Shopify projects
          and custom React / Next.js builds.
        </p>
      </div>

      <div className="mt-16">
        <PortfolioTabs />
      </div>
    </section>
  )
}

export default ProjectsPage
