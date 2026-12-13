import { useState } from "react"
import { Link } from "react-router-dom"

const links = [["About", "/#about"], ["Work", "/#projects"], ["Skills", "/#skills"], ["Connect", "/#connect"]]

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-5 md:px-10">
        <Link to="/" className="text-sm font-bold uppercase tracking-[0.25em] text-white">
          Mohamed Sallam
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur transition hover:border-[#C9A227]/70 hover:text-[#E8C766]"
        >
          Menu
          <span className="flex flex-col gap-[5px]" aria-hidden="true">
            <span className="block h-px w-5 bg-current" />
            <span className="block h-px w-5 bg-current" />
          </span>
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-[9999] flex flex-col bg-black/95 backdrop-blur-2xl">
          <div className="flex items-center justify-between px-5 py-5 md:px-10">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-white">Mohamed Sallam</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu"
              className="flex items-center gap-3 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-[#C9A227]/70 hover:text-[#E8C766]">
              Close <span aria-hidden="true">✕</span>
            </button>
          </div>
          <nav className="flex flex-1 flex-col items-center justify-center gap-4">
            {links.map(([label, to], i) => (
              <Link key={label} to={to} onClick={() => setOpen(false)}
                className="group flex items-baseline gap-4 text-5xl font-black uppercase leading-none text-white transition hover:text-[#E8C766] md:text-7xl">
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
