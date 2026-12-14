import { useMemo, useRef, useState } from "react"
import projectData from "../projects-data/projectsData.json"
import SelectedWork from "./SelectedWork"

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
  const workRef = useRef(null)

  const visibleProjects = useMemo(
    () => projectData.filter((project) => !project.hidden && !project.disabled),
    []
  )

  const tabs = useMemo(
    () => ALL_TABS
      .map((tab) => ({
        ...tab,
        count: visibleProjects.filter((project) => projectMatchesTab(project, tab.id)).length,
      }))
      .filter((tab) => tab.count > 0),
    [visibleProjects]
  )

  const effectiveTab = tabs.some((tab) => tab.id === activeTab) ? activeTab : tabs[0]?.id
  const filteredProjects = visibleProjects.filter((project) =>
    projectMatchesTab(project, effectiveTab)
  )
  const activeLabel = tabs.find((tab) => tab.id === effectiveTab)?.label ?? "Projects"

  const chooseTab = (tabId) => {
    setActiveTab(tabId)
    // Jump back to the start of the showcase so the new tab plays from project one.
    requestAnimationFrame(() => {
      const el = workRef.current
      if (!el) return
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80 })
      else el.scrollIntoView({ behavior: "smooth" })
    })
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3" role="tablist" aria-label="Project categories">
        {tabs.map((tab) => {
          const isActive = effectiveTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => chooseTab(tab.id)}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "bg-white text-black"
                  : "border border-white/25 bg-white/5 text-white backdrop-blur hover:border-silver/60 hover:text-silver-bright"
              }`}
            >
              {tab.label}
              <span className="ms-2 text-xs opacity-60">{tab.count}</span>
            </button>
          )
        })}
      </div>

      <div ref={workRef} className="-mx-5 mt-6 md:-mx-10">
        {filteredProjects.length > 0 ? (
          <SelectedWork
            key={effectiveTab}
            projectsOverride={filteredProjects}
            heading={activeLabel}
            showViewAll={false}
          />
        ) : (
          <p className="py-16 text-center text-white/50">No projects in this category yet.</p>
        )}
      </div>
    </div>
  )
}

export default PortfolioTabs
