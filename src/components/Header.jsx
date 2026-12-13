import { useState } from "react"
import { Link } from "react-router-dom"

const links = [["Work", "/#projects"], ["About", "/#about"], ["Skills", "/#skills"], ["Connect", "/#connect"]]

function Header() {
  const [open, setOpen] = useState(false)
  const [motion, setMotion] = useState(true)

  const toggleMotion = () => {
    setMotion((v) => {
      document.documentElement.classList.toggle("motion-off", v)
      return !v
    })
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-start justify-between px-5 py-5 md:px-10 md:py-7">
        <Link to="/" className="text-xl font-medium uppercase leading-[1.05] tracking-wide text-white md:text-2xl">
          Mohamed<br />Sallam
        </Link>

        <nav className="hidden items-center gap-10 pt-2 lg:flex" aria-label="Primary">
          {links.map(([label, to]) => (
            <Link key={label} to={to} className="text-xs font-semibold uppercase tracking-[0.22em] text-white/85 transition hover:text-[#E8C766]">
              {label}
            </Link>
          ))}
          <button type="button" onClick={toggleMotion} aria-pressed={motion}
            className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-white/85 transition hover:text-[#E8C766]">
            Motion
            <span className={`relative h-5 w-10 rounded-full border transition ${motion ? "border-[#C9A227]/80 bg-[#C9A227]/20" : "border-white/30 bg-white/5"}`} aria-hidden="true">
              <span className={`absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-white transition-all ${motion ? "right-1" : "left-1 opacity-50"}`} />
            </span>
          </button>
        </nav>

        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu"
          className="flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur transition hover:border-[#C9A227]/70 hover:text-[#E8C766] lg:hidden">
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
              className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-[#C9A227]/70 hover:text-[#E8C766]">
              Close ✕
            </button>
          </div>
          <nav className="flex flex-1 flex-col items-center justify-center gap-4">
            {links.map(([label, to], i) => (
              <Link key={label} to={to} onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 text-5xl font-black uppercase leading-none text-white transition hover:text-[#E8C766] md:text-7xl">
                <span className="text-sm font-medium text-[#C9A227]">0{i + 1}</span>{label}
              </Link>
            ))}
            <Link to="/projects" onClick={() => setOpen(false)}
              className="mt-6 rounded-full border border-[#C9A227]/60 px-8 py-3 text-xs font-bold uppercase tracking-[0.25em] text-[#E8C766] transition hover:bg-[#C9A227]/10">
              All Projects
            </Link>
          </nav>
        </div>
      )}
    </>
  )
}
export default Header
