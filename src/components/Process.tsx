"use client";
/** One sample store shown in the four states a project goes through. */
import { useEffect, useRef, useState } from "react";
import { gsap, reducedMotion } from "@/lib/gsap";
import { steps } from "@/data/profile";
import MockStore from "./MockStore";

export default function Process() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reducedMotion()) { setStep(3); root.current!.dataset.still = "1"; return; }
    const ctx = gsap.context(() => {
      const layers = gsap.utils.toArray<HTMLElement>(".p-layer");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.4,
          onUpdate: (s) => setStep(Math.min(3, Math.floor(s.progress * 4))) },
      });
      tl.from(".p-note", { yPercent: 60, autoAlpha: 0, rotate: 8, stagger: 0.14, duration: 0.25 }, 0.05);
      layers.slice(1).forEach((l, i) => {
        tl.fromTo(l, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.55 }, i + 0.72);
        tl.fromTo(l.querySelector(".p-edge"), { top: "0%", autoAlpha: 1 }, { top: "101%", duration: 0.55 }, i + 0.72);
      });
      tl.to({}, { duration: 0.35 }, 3.65);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="process" className="process">
      <div className="p-stage">
        <div className="p-text">
          <h2>From a chat to a live site</h2>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} data-on={step === i || undefined}><h3>{s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
        </div>
        <div className="p-page" role="img" aria-label="A sample cup shop going from notes, to wireframe, to design, to a working page">
          <div className="p-layer p-notes">
            <span className="p-note a">We sell handmade cups</span>
            <span className="p-note b">People buy them as gifts</span>
            <span className="p-note c">Warm colours, nothing fancy</span>
            <span className="p-note d">People order from the phone</span>
          </div>
          <div className="p-layer"><MockStore stage="wire" /><i className="p-edge" /></div>
          <div className="p-layer"><MockStore stage="ui" /><i className="p-edge" /></div>
          <div className="p-layer"><MockStore stage="live" /><i className="p-edge" /></div>
        </div>
      </div>
    </section>
  );
}
