import { useEffect, useMemo, useRef, useState } from "react"
import gsap from "gsap"
import projectData from '../projects-data/projectsData.json'
import PopupModal from "./PopupModal";
import ProjectCard from "./ProjectCard";

const ALL_TABS = [
  { id: "all", label: "All Projects" },
  { id: "featured", label: "Featured" },
  { id: "wordpress", label: "WordPress" },
  { id: "salla-zid", label: "Salla & Zid" },
  { id: "shopify", label: "Shopify" },
  { id: "react-next", label: "React / Next.js" },
]

function projectMatchesTab(project, tabId) {
  if (tabId === "all") return true
  if (tabId === "featured") return Boolean(project.featured)
  const categories = project.categories ?? [project.category]
  return categories.includes(tabId)
}

function PortfolioTabs() {
  const [activeTab, setActiveTab] = useState("all")
  const [selectProjectModal, setSelectProjectModal] = useState(null)
  const gridRef = useRef(null)

  const visibleProjects = useMemo(
    () => projectData.filter((project) => !project.hidden && !project.disabled),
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

    const cards = gridRef.current.querySelectorAll(".project-card")
    const tween = gsap.fromTo(
      cards,
      { opacity: 0.25, y: 28, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.55,
        ease: "power3.out",
        stagger: 0.07,
        clearProps: "opacity,transform",
      }
    )

    return () => {
      tween.kill()
      gsap.set(cards, { clearProps: "opacity,transform" })
    }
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
                      ? "bg-gradient-to-r from-[#C7CEDA] to-[#8B95A7] text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
                      : "bg-white/5 backdrop-blur border border-(--border) hover:border-[#C7CEDA]/50 hover:text-[#EDF1F7]"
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
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          {filteredProjects.length === 0 && (
            <p className="text-center text-(--text-muted) py-16">No projects in this category yet.</p>
          )}
        </div>
      </div>
      <PopupModal project={selectProjectModal} onClose={() => setSelectProjectModal(null)} />
    </>
  )
}

export default PortfolioTabs
