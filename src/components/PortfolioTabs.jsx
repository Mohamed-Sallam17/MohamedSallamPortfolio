import { useEffect, useMemo, useRef, useState } from "react"
import gsap from "gsap"
import projectData from '../projects-data/projectsData.json'
import PopupModal from "./PopupModal";

const ALL_TABS = [
  { id: "featured", label: "Featured" },
  { id: "salla-zid", label: "Salla & Zid" },
  { id: "shopify", label: "Shopify" },
  { id: "wordpress", label: "WordPress" },
  { id: "react-next", label: "React / Next.js" },
]

function projectMatchesTab(project, tabId) {
  if (tabId === "featured") return Boolean(project.featured)
  const categories = project.categories ?? [project.category]
  return categories.includes(tabId)
}

function PortfolioTabs() {
  const [activeTab, setActiveTab] = useState("featured")
  const [selectProjectModal, setSelectProjectModal] = useState(null)
  const gridRef = useRef(null)

  const visibleProjects = useMemo(
    () => projectData.filter((project) => !project.hidden),
    []
  )

  // Tabs with no visible projects are hidden automatically.
  // Adding a Shopify or React/Next.js project later will make its tab appear.
  const tabs = useMemo(
    () => ALL_TABS
      .map((tab) => ({
        ...tab,
        count: visibleProjects.filter((project) => projectMatchesTab(project, tab.id)).length,
      }))
      .filter((tab) => tab.count > 0),
    [visibleProjects]
  )

  const effectiveTab = tabs.some((tab) => tab.id === activeTab)
    ? activeTab
    : tabs[0]?.id

  const filteredProjects = visibleProjects.filter((project) =>
    projectMatchesTab(project, effectiveTab)
  )

  useEffect(() => {
    if (!gridRef.current) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { opacity: 0, y: 28, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          ease: "power3.out",
          stagger: 0.07,
          clearProps: "transform",
        }
      )
    }, gridRef)

    return () => ctx.revert()
  }, [effectiveTab])

  return (
    <>
      <div className="tabs">
        <div className="container">
          <div className="flex flex-wrap justify-center items-center gap-3 mb-12" role="tablist" aria-label="Project categories">
            {tabs.map((tab) => {
              const isActive = effectiveTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 shadow-[0_10px_30px_rgba(16,185,129,0.35)]"
                      : "bg-white/5 backdrop-blur border border-(--border) hover:border-emerald-400/50 hover:text-emerald-300"
                  }`}
                >
                  {tab.label}
                  <span className="ms-2 text-xs opacity-70">{tab.count}</span>
                </button>
              )
            })}
          </div>

          <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => (
              <article
                className="project-card premium-card overflow-hidden rounded-3xl"
                key={project.id}
              >
                <div className="project-image relative h-[35vh] overflow-hidden">
                  <img
                    src={project.screenshot || project.profileImage || project.image}
                    alt={project.imgAlt || project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  {project.featured && (
                    <span className="absolute left-4 top-4 rounded-full bg-emerald-400 px-3 py-1 text-xs font-bold text-slate-950">
                      Featured
                    </span>
                  )}
                </div>
                <div className="project-content space-y-4 p-5">
                  <h3 className="text-2xl lg:text-3xl">{project.title}</h3>
                  <p className="text-(--text-muted)">{project.description}</p>
                  <div className="tech-stack flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        className="tech-badge inline-block w-max px-3 py-1.5 bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 rounded-full whitespace-nowrap text-sm"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 actions-btn">
                    {project.links.live && project.links.live !== "#" && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center bg-white/5 hover:bg-emerald-400 hover:text-slate-950 border border-(--border) font-semibold py-2.5 px-4 rounded-xl transition-colors"
                      >
                        Visit Site
                      </a>
                    )}
                    {project.links.github && project.links.github !== "#" && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center bg-white/5 hover:bg-emerald-400 hover:text-slate-950 border border-(--border) font-semibold py-2.5 px-4 rounded-xl transition-colors"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <PopupModal project={selectProjectModal} onClose={() => setSelectProjectModal(null)} />
    </>
  )
}

export default PortfolioTabs
