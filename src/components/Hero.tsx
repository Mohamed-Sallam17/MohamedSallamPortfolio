"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, reducedMotion } from "@/lib/gsap";
import { profile, roles } from "@/data/profile";
import DotPortrait from "./DotPortrait";
import { useNav } from "./Shell";

// Word widths in em for Anybody 900 at wdth 50, and how much one wdth unit adds.
const FIT = [{ at50: 2.95, per: 0.0537 }, { at50: 2.25, per: 0.0435 }];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const progress = useRef(0);
  const [active, setActive] = useState(0);
  const { scrollTo } = useNav();

  // Both words always fill the full width, whatever the screen shape.
  useEffect(() => {
    const h = name.current!;
    const fit = () => {
      const cs = getComputedStyle(h), w = h.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const tall = root.current!.firstElementChild!.clientHeight * (innerWidth < 860 ? 0.2 : 0.3);
      const em = Math.max(3.02, Math.min(7, w / (tall / 0.675)));
      h.style.fontSize = w / em + "px";
      [...h.children].forEach((s, i) => (s as HTMLElement).style.setProperty("--w", String(Math.max(50, Math.min(150, 50 + (em - FIT[i].at50) / FIT[i].per)))));
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(h.parentElement!);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const st = ScrollTrigger.create({ trigger: root.current, start: "top top", end: "bottom bottom", onUpdate: (s) => { progress.current = s.progress; } });
    if (reducedMotion()) return () => st.kill();
    const t = setInterval(() => setActive((a) => (a + 1) % roles.length), 2600);
    const ctx = gsap.context(() => {
      gsap.to("h1 span:first-child", { xPercent: -14, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.5 } });
      gsap.to("h1 span:last-child", { xPercent: 14, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.5 } });
    }, root);
    const words = [...name.current!.children] as HTMLElement[];
    const light = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || scrollY > innerHeight) return;
      words.forEach((w) => { const r = w.getBoundingClientRect(); w.style.setProperty("--mx", e.clientX - r.left + "px"); w.style.setProperty("--my", e.clientY - r.top + "px"); });
    };
    addEventListener("pointermove", light, { passive: true });
    return () => { clearInterval(t); st.kill(); ctx.revert(); removeEventListener("pointermove", light); };
  }, []);

  return (
    <section ref={root} className="hero">
      <div className="hero-stage">
        <h1 ref={name} aria-label="Mohamed Sallam"><span aria-hidden="true">MOHAMED</span><span aria-hidden="true">SALLAM</span></h1>
        <DotPortrait progress={progress} active={active} />
        <div className="hero-foot">
          <p>I build online stores and websites that are ready to sell.</p>
          <div className="hero-cta">
            <a className="btn" href="#ring" onClick={(e) => { e.preventDefault(); scrollTo("#ring"); }}>See the work</a>
            <a className="btn white" href={profile.whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          </div>
          <ul className="roles" aria-label="What I work with">
            {roles.map((r, i) => <li key={r} data-on={i === active || undefined} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}>{r}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
