"use client";
import { useEffect, useRef } from "react";
import { gsap, reducedMotion } from "@/lib/gsap";

const text = "Websites change after I hand them over. Banners swap, sections move, seasons pass. So I keep every page here exactly as it looked on delivery day.";

export default function Statement() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo("span", { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top 65%", end: "bottom 75%", scrub: 0.5 } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} className="statement">
      <p>{text.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>
    </section>
  );
}
