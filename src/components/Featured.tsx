"use client";
/** Scrolling the page scrolls the client's page, from its header to its footer. */
import { useEffect, useRef, useState } from "react";
import { gsap, reducedMotion } from "@/lib/gsap";
import { asset } from "@/lib/asset";
import { isFlat, stageColor } from "@/lib/theme";
import type { Project } from "@/lib/projects";
import { TLink, useNav } from "./Shell";

const STEP = 1.5; // timeline length of one project

export default function Featured({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollTo } = useNav();

  useEffect(() => {
    if (reducedMotion()) { root.current!.dataset.still = "1"; return; }
    const ctx = gsap.context(() => {
      const stage = root.current!.querySelector<HTMLElement>(".f-stage")!;
      const frames = gsap.utils.toArray<HTMLElement>(".f-frame");
      const infos = gsap.utils.toArray<HTMLElement>(".f-info");
      const n = projects.length;
      gsap.set(infos.slice(1), { autoAlpha: 0 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: (s) => setActive(Math.min(n - 1, Math.floor((s.progress * n * STEP + 0.3) / STEP))) },
      });
      frames.forEach((f, i) => {
        const img = f.querySelector("img")!, view = f.querySelector<HTMLElement>(".f-view")!;
        const at = i * STEP;
        if (i) {
          tl.fromTo(f, { yPercent: 115, rotate: 5 }, { yPercent: 0, rotate: 0, duration: 0.5, ease: "power2.out" }, at - 0.4)
            .to(frames[i - 1], { scale: 0.92, yPercent: innerWidth < 860 ? 0 : -7, duration: 0.5 }, at - 0.4)
            .to(isFlat ? {} : stage, isFlat ? { duration: 0.25 } : { backgroundColor: stageColor(projects[i].colors.background), color: projects[i].colors.text, duration: 0.25 }, at - 0.3)
            .to(infos[i - 1], { autoAlpha: 0, y: -50, duration: 0.18 }, at - 0.35)
            .fromTo(infos[i], { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: "power2.out" }, at - 0.15)
            .fromTo(infos[i].querySelector("h3"), { "--w": innerWidth < 860 ? 112 : 150 }, { "--w": 92, duration: 0.35, ease: "power2.out" }, at - 0.15);
        }
        tl.to(img, { y: () => -(img.offsetHeight - view.clientHeight), duration: STEP - 0.55 }, at + 0.1);
      });
      tl.to({}, { duration: 0.05 }, n * STEP - 0.05);
    }, root);
    return () => ctx.revert();
  }, [projects]);

  const jump = (i: number) => {
    const el = root.current!;
    if (el.dataset.still) { el.querySelectorAll(".f-info")[i].scrollIntoView(); return; }
    const y = el.getBoundingClientRect().top + scrollY;
    scrollTo(y + ((i * STEP + 0.12) / (projects.length * STEP)) * (el.offsetHeight - innerHeight));
  };

  return (
    <section ref={root} id="featured" className="featured" style={{ height: `${projects.length * 170 + 100}vh` }} aria-label="Featured work">
      <div className="f-stage" style={{ background: stageColor(projects[0].colors.background), color: projects[0].colors.text }}>
        {projects.map((p, i) => (
          <article key={p.slug} style={{ "--bg": p.colors.background, "--ink": p.colors.text } as React.CSSProperties}>
            <div className="f-info" inert={active !== i && undefined}>
              <h3>{p.title}</h3>
              <p className="f-kind">{p.type} on {p.platform}</p>
              <p className="f-sum">{p.summary}</p>
              <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <TLink className="btn cur" href={`/work/${p.slug}`}>Open the full page</TLink>
            </div>
            <div className="f-frame" data-cursor="Scroll" style={{ zIndex: i + 1 }}>
              <div className="f-dots" aria-hidden="true"><i /><i /><i /></div>
              <div className="f-view"><img src={asset(p.images.full)} width={p.images.width} height={p.images.height} alt={`${p.title} home page`} loading={i < 2 ? "eager" : "lazy"} /></div>
            </div>
          </article>
        ))}
        <div className="f-jump" role="group" aria-label="Jump to a project">
          {projects.map((p, i) => (
            <button key={p.slug} onClick={() => jump(i)} aria-label={p.title} aria-current={active === i || undefined}><span /></button>
          ))}
        </div>
      </div>
      <TLink href="/work" className="all-link f-all">All Projects</TLink>
    </section>
  );
}
