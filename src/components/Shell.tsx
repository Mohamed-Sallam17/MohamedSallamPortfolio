"use client";
/**
 * Smooth scroll (Lenis), page transition curtain, header and back-to-top.
 * The curtain does what Barba.js does (cover, swap, reveal) but hands the swap
 * to the Next.js router, because Barba replaces the DOM that React owns.
 */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, reducedMotion } from "@/lib/gsap";
import { Wordmark } from "./Logo";
import { profile } from "@/data/profile";
import { Cursor, OverLight, ScrollBar } from "./Chrome";

type Nav = { go: (href: string) => void; scrollTo: (target: string | number) => void };
const NavContext = createContext<Nav>({ go: () => {}, scrollTo: () => {} });
export const useNav = () => useContext(NavContext);

const HIDDEN_BELOW = "M0 100 Q50 100 100 100 L100 100 L0 100 Z";
const RISING = "M0 45 Q50 0 100 45 L100 100 L0 100 Z";
const FULL = "M0 0 Q50 0 100 0 L100 100 L0 100 Z";
const FULL_B = "M0 0 L100 0 L100 100 Q50 100 0 100 Z";
const LEAVING = "M0 0 L100 0 L100 45 Q50 90 0 45 Z";
const HIDDEN_ABOVE = "M0 0 L100 0 L100 0 Q50 0 0 0 Z";

/** One layer's whole move. Each layer owns its timeline, so neither waits for the other. */
const sweep = (el: SVGPathElement, half: string, end: string) =>
  gsap.timeline().to(el, { attr: { d: half }, duration: 0.32, ease: "power2.in" }).to(el, { attr: { d: end }, duration: 0.4, ease: "power2.out" });

export default function Shell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useRef<Lenis | null>(null);
  const back = useRef<SVGPathElement>(null);
  const front = useRef<SVGPathElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLButtonElement>(null);
  const covering = useRef(false);
  const anchor = useRef<string | null>(null);
  const first = useRef(true);
  const [ready, setReady] = useState(false);
  const [menu, setMenu] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const scrollTo = useCallback((target: string | number) => {
    if (lenis.current) lenis.current.scrollTo(target, { duration: 1.4 });
    else if (typeof target === "number") window.scrollTo(0, target);
    else document.querySelector(target)?.scrollIntoView();
  }, []);

  const reveal = useCallback(() => {
    return gsap
      .timeline({
        onStart: () => { document.documentElement.dataset.ready = "1"; },
        onComplete: () => { covering.current = false; gsap.set(curtain.current, { visibility: "hidden" }); lenis.current?.start(); },
      })
      .to(logo.current, { yPercent: -60, autoAlpha: 0, duration: 0.25, ease: "power2.in" })
      .set([back.current, front.current], { attr: { d: FULL_B } }, 0.12)
      .add(sweep(front.current!, LEAVING, HIDDEN_ABOVE), 0.14)
      .add(sweep(back.current!, LEAVING, HIDDEN_ABOVE), 0.22);
  }, []);

  // Smooth scroll
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    let tick: ((t: number) => void) | undefined;
    if (!reducedMotion()) {
      const l = new Lenis({ lerp: 0.11 });
      lenis.current = l;
      l.on("scroll", ScrollTrigger.update);
      tick = (t) => l.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(200, 33);
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      top.current?.style.setProperty("--p", String(max > 0 ? scrollY / max : 0));
      top.current?.toggleAttribute("data-on", scrollY > innerHeight * 0.6);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      removeEventListener("scroll", onScroll);
      if (tick) gsap.ticker.remove(tick);
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, []);

  // First load: draw the logo, then lift the curtain
  useEffect(() => {
    if (reducedMotion()) {
      gsap.set(curtain.current, { visibility: "hidden" });
      document.documentElement.dataset.ready = "1";
      setReady(true);
      return;
    }
    covering.current = true;
    lenis.current?.stop();
    const letters = logo.current!.querySelectorAll("path");
    const tl = gsap.timeline({ onComplete: () => { setReady(true); reveal(); } })
      .fromTo(letters, { yPercent: 130 }, { yPercent: 0, duration: 0.7, stagger: 0.07, ease: "back.out(2.2)" })
      .to({}, { duration: 0.15 });
    return () => { tl.kill(); };
  }, [reveal]);

  // After every route change
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const target = anchor.current && document.querySelector<HTMLElement>(anchor.current);
    anchor.current = null;
    const id = setTimeout(() => {
      lenis.current?.resize();
      ScrollTrigger.refresh();
      const y = target ? target.getBoundingClientRect().top + scrollY : 0;
      if (lenis.current) lenis.current.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
      // let the new page paint once before lifting
      if (covering.current) requestAnimationFrame(() => requestAnimationFrame(() => reveal()));
    }, 90);
    return () => clearTimeout(id);
  }, [pathname, reveal]);

  // Phone menu: freeze the page behind it, close with Escape
  useEffect(() => {
    if (!menu) return;
    lenis.current?.stop();
    document.body.style.overflow = "hidden";
    panel.current?.querySelector("a")?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); burger.current?.focus(); } };
    const wide = matchMedia("(min-width: 861px)"), close = () => setMenu(false);
    addEventListener("keydown", key); wide.addEventListener("change", close);
    return () => { removeEventListener("keydown", key); wide.removeEventListener("change", close); document.body.style.overflow = ""; if (!covering.current) lenis.current?.start(); };
  }, [menu]);

  const go = useCallback((href: string) => {
    setMenu(false);
    const [path, hash] = href.split("#");
    if ((path || "/") === pathname) { setTimeout(() => scrollTo(hash ? "#" + hash : 0), 30); return; }
    if (covering.current) return;
    anchor.current = hash ? "#" + hash : null;
    if (reducedMotion()) { router.push(path || "/"); return; }
    covering.current = true;
    lenis.current?.stop();
    const letters = logo.current!.querySelectorAll("path");
    gsap.timeline()
      .set(curtain.current, { visibility: "visible" })
      .set([back.current, front.current], { attr: { d: HIDDEN_BELOW } })
      .set(logo.current, { yPercent: 0, autoAlpha: 1 })
      .set(letters, { yPercent: 130 })
      .add(sweep(back.current!, RISING, FULL), 0)
      .add(sweep(front.current!, RISING, FULL), 0.08)
      .to(letters, { yPercent: 0, duration: 0.42, stagger: 0.03, ease: "back.out(2)" }, 0.34)
      .call(() => router.push(path || "/", { scroll: false }), [], 0.86);
  }, [pathname, router, scrollTo]);

  return (
    <NavContext.Provider value={{ go, scrollTo }}>
      <div className="aura" aria-hidden="true"><i /><i /><i /></div>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <TLink href="/" className="brand" aria-label="Mohamed Sallam, home"><Wordmark /></TLink>
        <nav aria-label="Main" className="links">
          <TLink href="/work">Work</TLink>
          <TLink href="/#process">Process</TLink>
          <TLink href="/#experience">Experience</TLink>
          <TLink href="/#contact">Contact</TLink>
        </nav>
        <button ref={burger} className="burger" aria-expanded={menu} aria-controls="menu" aria-label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu(!menu)}><i /><i /></button>
      </header>
      <div ref={panel} id="menu" className="menu" data-open={menu || undefined} inert={!menu}>
        <nav aria-label="Menu">
          {[["Home", "/"], ["Work", "/work"], ["Process", "/#process"], ["Experience", "/#experience"], ["Contact", "/#contact"]].map(([label, href], i) => (
            <TLink key={href} href={href} style={{ "--i": i } as React.CSSProperties}>{label}</TLink>
          ))}
        </nav>
        <a className="btn white" href={profile.whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
      </div>
      <main id="main" data-loaded={ready || undefined}>{children}</main>
      <button ref={top} className="to-top" onClick={() => scrollTo(0)} aria-label="Back to top">
        <svg viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="28" cy="28" r="25" /><circle className="ring" cx="28" cy="28" r="25" pathLength={1} />
          <path d="M28 38V19M20 27l8-8 8 8" />
        </svg>
      </button>
      <ScrollBar />
      <OverLight />
      <Cursor />
      <div ref={curtain} className="curtain" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path ref={back} className="c-back" d={FULL} /><path ref={front} className="c-front" d={FULL} />
        </svg>
        <div ref={logo}><Wordmark /></div>
      </div>
    </NavContext.Provider>
  );
}

/** Internal link that runs the page transition. */
export function TLink({ href, onClick, ...rest }: React.ComponentProps<"a"> & { href: string }) {
  const { go } = useNav();
  return (
    <a href={href} {...rest} onClick={(e) => {
      onClick?.(e);
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      go(href);
    }} />
  );
}
