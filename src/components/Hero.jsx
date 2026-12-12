import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { GrDownload } from 'react-icons/gr'
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa'

const platforms = ['Salla', 'Zid', 'Shopify', 'WordPress', 'React / Next.js']

function Hero() {
  const sectionRef = useRef(null)
  const visualRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo('.hero-badge', { opacity: 0, y: 24, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.65 })
        .fromTo('.hero-line-inner', { yPercent: 115 }, { yPercent: 0, duration: 0.95, stagger: 0.13, ease: 'power4.out' }, '-=0.3')
        .fromTo('.hero-copy', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.75 }, '-=0.45')
        .fromTo('.hero-actions > *', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.09 }, '-=0.4')
        .fromTo('.hero-stat', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.09 }, '-=0.35')
        .fromTo(
          '.hero-visual',
          { opacity: 0, y: 48, rotateY: -10, rotateX: 5 },
          { opacity: 1, y: 0, rotateY: 0, rotateX: 0, duration: 1.05, ease: 'power3.out' },
          '-=0.85'
        )
        .fromTo('.hero-chip', { opacity: 0, scale: 0.8, y: 16 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'back.out(1.7)' }, '-=0.55')

      // Animated counters
      gsap.utils.toArray('.hero-count').forEach((el) => {
        const target = Number(el.dataset.count || 0)
        const counter = { value: 0 }
        gsap.to(counter, {
          value: target,
          duration: 1.4,
          delay: 0.55,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}+`
          },
        })
      })

      // Gentle floating chips and orbs
      gsap.to('.hero-chip', {
        y: -10,
        duration: 2.2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: 0.28,
      })
      gsap.to('.hero-orb', {
        scale: 1.14,
        opacity: 0.85,
        duration: 3.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: 0.6,
      })
      gsap.to('.scroll-cue-dot', {
        y: 14,
        opacity: 0.15,
        duration: 1.15,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: -1,
      })
    }, sectionRef)

    const section = sectionRef.current
    const visual = visualRef.current
    const layers = section ? gsap.utils.toArray('[data-depth]', section) : []
    const setters = layers.map((layer) => ({
      depth: Number(layer.dataset.depth || 10),
      xTo: gsap.quickTo(layer, 'x', { duration: 0.7, ease: 'power3.out' }),
      yTo: gsap.quickTo(layer, 'y', { duration: 0.7, ease: 'power3.out' }),
    }))

    const onMouseMove = (event) => {
      if (!section || window.innerWidth < 1024) return
      const rect = section.getBoundingClientRect()
      const relX = (event.clientX - rect.left) / rect.width - 0.5
      const relY = (event.clientY - rect.top) / rect.height - 0.5

      setters.forEach(({ depth, xTo, yTo }) => {
        xTo(relX * depth)
        yTo(relY * depth)
      })

      if (visual) {
        gsap.to(visual, {
          rotateY: relX * 7,
          rotateX: relY * -7,
          transformPerspective: 1100,
          duration: 0.7,
          ease: 'power3.out',
        })
      }
    }

    const onMouseLeave = () => {
      setters.forEach(({ xTo, yTo }) => {
        xTo(0)
        yTo(0)
      })
      if (visual) {
        gsap.to(visual, { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'power3.out' })
      }
    }

    section?.addEventListener('mousemove', onMouseMove)
    section?.addEventListener('mouseleave', onMouseLeave)

    return () => {
      section?.removeEventListener('mousemove', onMouseMove)
      section?.removeEventListener('mouseleave', onMouseLeave)
      ctx.revert()
    }
  }, [])

  return (
    <section ref={sectionRef} className="hero-section relative min-h-dvh overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.055)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]" />
      <div data-depth="26" aria-hidden="true" className="hero-orb pointer-events-none absolute -top-36 left-[8%] h-96 w-96 rounded-full bg-violet-500/25 blur-3xl" />
      <div data-depth="-20" aria-hidden="true" className="hero-orb pointer-events-none absolute right-[-7rem] top-1/4 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl" />
      <div data-depth="14" aria-hidden="true" className="pointer-events-none absolute bottom-[-10rem] left-1/3 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-3xl" />

      <div className="container relative z-10 mx-auto min-h-dvh px-4 pb-20 pt-32 lg:pt-36">
        <div className="grid min-h-[calc(100dvh-9rem)] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="text-center lg:text-left">
            <p className="hero-badge inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-violet-300 md:text-sm">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.9)]" />
              Mohamed Sallam · Frontend &amp; E-commerce Developer
            </p>

            <h1 className="mt-7 text-5xl font-extrabold leading-[1.05] md:text-6xl xl:text-7xl">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">I build e-commerce</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">stores <span className="gradient-text">ready</span></span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="hero-line-inner gradient-text block">to sell.</span>
              </span>
            </h1>

            <p className="hero-copy mx-auto mt-6 max-w-2xl text-base leading-relaxed text-(--text-muted) md:text-xl lg:mx-0">
              Stores and websites on Salla, Zid, Shopify, WooCommerce and
              WordPress — plus custom React &amp; Next.js experiences for
              remote and Gulf clients.
            </p>

            <div className="hero-actions mt-9 flex flex-wrap items-center justify-center gap-3 md:gap-4 lg:justify-start">
              <a
                href="https://wa.me/201006830249?text=Hello%20Mohamed%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-(--border) bg-gradient-to-r from-violet-400 to-cyan-400 px-6 py-4 text-sm font-bold text-slate-950 shadow-[0_16px_45px_rgba(139,92,246,0.38)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_55px_rgba(139,92,246,0.5)] md:text-base"
              >
                <FaWhatsapp />
                Hire Me on WhatsApp
              </a>
              <a href="/#projects" className="flex items-center gap-2 rounded-full border border-(--border) bg-white/5 px-6 py-4 text-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-violet-400/60 md:text-base">
                View My Work
                <FaArrowRight className="text-(--primary)" />
              </a>
              <a
                href="/Mohamed Sallam-Frontend Developer-CV.pdf"
                download="Mohamed Sallam-Frontend Developer-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-(--border) bg-white/5 px-6 py-4 text-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-violet-400/60 md:text-base"
              >
                <GrDownload className="text-(--primary)" />
                Download CV
              </a>
            </div>

            <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-3 md:gap-4 lg:mx-0">
              <div className="hero-stat premium-card rounded-2xl px-3 py-4 text-center lg:text-left">
                <p className="hero-count text-2xl font-extrabold md:text-3xl" data-count="3">0+</p>
                <p className="mt-1 text-xs text-(--text-muted) md:text-sm">Years experience</p>
              </div>
              <div className="hero-stat premium-card rounded-2xl px-3 py-4 text-center lg:text-left">
                <p className="hero-count text-2xl font-extrabold md:text-3xl" data-count="10">0+</p>
                <p className="mt-1 text-xs text-(--text-muted) md:text-sm">Projects shown</p>
              </div>
              <div className="hero-stat premium-card rounded-2xl px-3 py-4 text-center lg:text-left">
                <p className="text-2xl font-extrabold md:text-3xl">Remote</p>
                <p className="mt-1 text-xs text-(--text-muted) md:text-sm">Freelance &amp; full-time</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px]" data-depth="10">
            <div ref={visualRef} className="hero-visual premium-card relative overflow-hidden rounded-[2rem] p-3 will-change-transform">
              <div className="overflow-hidden rounded-[1.55rem] border border-white/10 bg-[#0B1018]">
                <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-300" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  <span className="ms-3 truncate rounded-full bg-white/5 px-4 py-1.5 text-xs text-(--text-muted)">
                    mohamed-sallam.me
                  </span>
                </div>
                <div className="relative h-[340px] overflow-hidden md:h-[420px]">
                  <img
                    src="/assets/projects/mahmosah/fullscreenshot.png"
                    alt="Mahmosah Salla store by Mohamed Sallam"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-transparent to-transparent" />
                  <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-black/45 p-5 backdrop-blur-xl">
                    <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">Featured store</p>
                    <p className="mt-2 text-2xl font-bold">Mahmosah — Salla Store</p>
                    <p className="mt-1 text-sm text-slate-300">Custom storefront experience, built to turn visitors into customers.</p>
                  </div>
                </div>
              </div>
            </div>

            {platforms.map((platform, index) => {
              const positions = [
                '-left-3 top-10 md:-left-10',
                'right-2 top-2 md:-right-5',
                '-left-2 bottom-28 md:-left-12',
                'right-3 bottom-36 md:-right-8',
                'left-1/2 -bottom-5 -translate-x-1/2',
              ]
              return (
                <span
                  key={platform}
                  className={`hero-chip absolute ${positions[index]} rounded-full border border-violet-400/30 bg-[#101722]/90 px-4 py-2 text-xs font-bold shadow-[0_16px_40px_rgba(0,0,0,0.4)] backdrop-blur md:text-sm`}
                >
                  {platform}
                </span>
              )
            })}
          </div>
        </div>

        <a href="#about" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-(--text-muted) md:flex" aria-label="Scroll to about section">
          Scroll
          <span className="flex h-10 w-6 justify-center rounded-full border border-white/20 pt-2">
            <span className="scroll-cue-dot h-2 w-2 rounded-full bg-cyan-300" />
          </span>
        </a>
      </div>
    </section>
  )
}

export default Hero
