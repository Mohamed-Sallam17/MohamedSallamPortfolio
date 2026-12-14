import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const links = [["Work", "/#projects"], ["About", "/#about"], ["Skills", "/#skills"], ["Connect", "/#connect"]]

function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined

    const root = document.documentElement
    const previousRootOverflow = root.style.overflow
    const previousBodyOverflow = document.body.style.overflow
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false)
    }

    root.style.overflow = "hidden"
    document.body.style.overflow = "hidden"
    window.__lenis?.stop()
    window.addEventListener("keydown", closeOnEscape)

    return () => {
      root.style.overflow = previousRootOverflow
      document.body.style.overflow = previousBodyOverflow
      window.__lenis?.start()
      window.removeEventListener("keydown", closeOnEscape)
    }
  }, [open])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-start justify-between px-5 py-5 md:px-10 md:py-7">
        <Link to="/" className="flex items-center gap-3.5" aria-label="Mohamed Sallam — home">
          <img src="/assets/logo.svg" alt="" className="h-11 w-11 md:h-12 md:w-12" />
          <span className="text-xl font-medium uppercase leading-[1.05] tracking-wide text-white md:text-2xl">
            Mohamed<br />Sallam
          </span>
        </Link>

        
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="site-menu"
          className="menu-pill group relative flex items-center gap-3 overflow-hidden rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em]">
          <span aria-hidden="true" className="menu-pill-shine pointer-events-none absolute inset-0 -translate-x-full transition-transform duration-700 ease-out group-hover:translate-x-full" />
          <span className="relative">Menu</span>
          <span className="relative flex flex-col gap-[5px]" aria-hidden="true">
            <span className="block h-px w-5 bg-current transition-all duration-500 group-hover:w-6" />
            <span className="block h-px w-5 bg-current transition-all duration-500 group-hover:w-3.5" />
          </span>
        </button>
      </header>

      {open && (
        <div id="site-menu" className="menu-overlay fixed inset-0 z-[9999] flex flex-col backdrop-blur-2xl">
          <div className="flex items-start justify-between px-5 py-5 md:px-10">
            <span className="text-xl font-medium uppercase leading-[1.05] text-white">Mohamed<br />Sallam</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu"
              className="menu-pill group relative overflow-hidden rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em]">
              <span aria-hidden="true" className="menu-pill-shine pointer-events-none absolute inset-0 -translate-x-full transition-transform duration-700 ease-out group-hover:translate-x-full" />
              Close ✕
            </button>
          </div>
          <nav className="flex flex-1 flex-col items-center justify-center gap-4">
            {links.map(([label, to]) => (
              <Link key={label} to={to} onClick={() => setOpen(false)}
                className="menu-link flex items-baseline gap-4 text-5xl font-black uppercase leading-none text-white transition hover:text-silver-bright md:text-7xl">
                {label}
              </Link>
            ))}
            <Link to="/projects" onClick={() => setOpen(false)}
              className="mt-6 rounded-full border border-silver/60 px-8 py-3 text-xs font-bold uppercase tracking-[0.25em] text-silver-bright transition hover:bg-silver/10">
              All Projects
            </Link>
          </nav>
        </div>
      )}
    </>
  )
}
export default Header
