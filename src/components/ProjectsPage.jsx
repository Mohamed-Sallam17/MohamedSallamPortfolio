import { useEffect } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import PortfolioTabs from "./PortfolioTabs"

function ProjectsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    gsap.fromTo(
      ".projects-page-head",
      { opacity: 0, y: 32 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", clearProps: "opacity,transform" }
    )
  }, [])

  return (
    <section className="pt-36 pb-8">
      <div className="container">
        <div className="projects-page-head text-center mb-4">
          <span className="uppercase text-sm lg:text-lg text-(--primary) mb-4 block">Portfolio</span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl mb-4">
            All <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-(--text-muted) max-w-2xl mx-auto">
            Browse featured work, WordPress websites, Salla &amp; Zid stores,
            Shopify projects and custom React / Next.js builds.
          </p>
          <Link to="/" className="inline-block mt-6 text-violet-300 hover:text-cyan-300 transition-colors">
            ← Back to home
          </Link>
        </div>
      </div>
      <PortfolioTabs />
    </section>
  )
}

export default ProjectsPage
