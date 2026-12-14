import { useState } from "react"
import { Link } from "react-router-dom"

const links = [["Work", "/#projects"], ["About", "/#about"], ["Skills", "/#skills"], ["Connect", "/#connect"]]

function Header() {
  const [open, setOpen] = useState(false)


  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-start justify-between px-5 py-5 md:px-10 md:py-7">
        <Link to="/" className="flex items-center gap-3.5" aria-label="Mohamed Sallam — home">
          <img src="/assets/logo.svg" alt="" className="h-11 w-11 md:h-12 md:w-12" />
          <span className="text-xl font-medium uppercase leading-[1.05] tracking-wide text-white md:text-2xl">
            Mohamed<br />Sallam
          </span>
        </Link>

        
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu"
          className="flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur transition hover:border-silver/70 hover:text-silver-bright">
          Menu
          <span className="flex flex-col gap-[5px]" aria-hidden="true">
            <span className="block h-px w-5 bg-current" />
            <span className="block h-px w-5 bg-current" />
          </span>
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-[9999] flex flex-col bg-black/95 backdrop-blur-2xl">
          <div className="flex items-start justify-between px-5 py-5 md:px-10">
            <span className="text-xl font-medium uppercase leading-[1.05] text-white">Mohamed<br />Sallam</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu"
              className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-silver/70 hover:text-silver-bright">
              Close ✕
            </button>
          </div>
          <nav className="flex flex-1 flex-col items-center justify-center gap-4">
            {links.map(([label, to]) => (
              <Link key={label} to={to} onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 text-5xl font-black uppercase leading-none text-white transition hover:text-silver-bright md:text-7xl">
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
