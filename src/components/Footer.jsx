function Footer() {
  return (
    <footer className="relative px-5 pb-10 pt-4 md:px-10" id="contact">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
        <p className="text-xs font-normal uppercase tracking-[0.3em] text-white/45">
          © {new Date().getFullYear()} Mohamed Sallam
        </p>
        <p className="text-xs font-normal uppercase tracking-[0.3em] text-white/35">
          Frontend — WordPress Developer
        </p>
      </div>
    </footer>
  )
}

export default Footer
