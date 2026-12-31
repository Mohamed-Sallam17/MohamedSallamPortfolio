"use client";
/** A brush line that draws itself down the page and passes each company. */
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, reducedMotion } from "@/lib/gsap";
import { experience } from "@/data/profile";

const S = { fill: "none", stroke: "#17130a", strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const art: Record<string, React.ReactNode> = {
  // a studio with a team at the windows
  azzrk: <><rect x="52" y="34" width="136" height="150" rx="6" fill="#ffbe0b" /><rect x="72" y="54" width="42" height="42" fill="#fff" /><rect x="128" y="54" width="42" height="42" fill="#2733e6" /><rect x="72" y="112" width="42" height="42" fill="#2733e6" />
    <g {...S}><path d="M52 184V40q0-6 6-6h124q6 0 6 6v144M22 184h196M72 54h42v42H72zM128 54h42v42h-42zM72 112h42v42H72zM128 184v-66q0-6 6-6h30q6 0 6 6v66M160 150v6" /><path d="M93 96V84M84 96q0-12 9-12t9 12" /><circle cx="93" cy="73" r="6" /><path d="M78 34V16h34v18" /></g><path d="M149 96V84M140 96q0-12 9-12t9 12" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" /><circle cx="149" cy="73" r="6" stroke="#fff" strokeWidth="5" fill="none" /></>,
  // a laptop linked to the world
  wogod: <><circle cx="150" cy="72" r="50" fill="#2733e6" /><rect x="34" y="92" width="120" height="78" rx="8" fill="#ffbe0b" />
    <g {...S}><circle cx="150" cy="72" r="50" /><path d="M150 22c-26 20-26 58-14 70M150 22c30 26 30 74 0 100M103 56h94M154 92h42" stroke="#fff" /><circle cx="150" cy="72" r="50" /><rect x="34" y="92" width="120" height="78" rx="8" fill="#ffbe0b" /><path d="M14 186h160l-8-16H22zM74 116l-16 15 16 15M114 116l16 15-16 15M100 112l-12 38" /></g></>,
  // wameed means a flash
  wameed: <><path d="M120 16c6 52 24 74 82 86-58 10-76 32-82 86-6-54-24-76-82-86 58-12 76-34 82-86z" fill="#ffbe0b" /><path d="M192 24c2 16 8 22 24 25-16 3-22 9-24 25-2-16-8-22-24-25 16-3 22-9 24-25z" fill="#ffe7a8" />
    <g {...S}><path d="M120 16c6 52 24 74 82 86-58 10-76 32-82 86-6-54-24-76-82-86 58-12 76-34 82-86zM192 24c2 16 8 22 24 25-16 3-22 9-24 25-2-16-8-22-24-25 16-3 22-9 24-25z" /><path d="M42 40l12 12M34 160l14-10M196 160l-12-10" /></g></>,
};

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  const line = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = root.current!, svg = line.current!, route = svg.parentElement!, still = reducedMotion();
    const [ink, mask, tip] = [svg.querySelector<SVGPathElement>(".ink")!, svg.querySelector<SVGPathElement>(".reveal")!, svg.querySelector<SVGCircleElement>(".tip")!];
    let st: ScrollTrigger | undefined, W = 0, H = 0;

    const draw = () => {
      const w = route.clientWidth, h = route.clientHeight;
      if (w === W && h === H) return; W = w; H = h;
      const phone = w < 760, stops = [...route.querySelectorAll<HTMLElement>(".x-stop")];
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      const pts: [number, number][] = [[phone ? 16 : w * 0.5, 0]];
      stops.forEach((s, i) => {
        const h3 = s.querySelector("h3")!, y = s.offsetTop + h3.offsetTop + h3.offsetHeight / 2;
        pts.push([phone ? (i % 2 ? 22 : 9) : w * (i % 2 ? 0.58 : 0.42), y]);
      });
      pts.push([phone ? 16 : w * 0.5, h]);
      let d = `M${pts[0]}`;
      for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], m = (y1 - y0) * 0.45; d += `C${x0} ${y0 + m} ${x1} ${y1 - m} ${x1} ${y1}`; }
      mask.setAttribute("d", d);
      const len = mask.getTotalLength(), L: string[] = [], Rr: string[] = [], thick = phone ? 3 : 5;
      for (let s = 0; s <= len; s += 7) { // brush: pressure changes along the way
        const a = mask.getPointAtLength(s), b = mask.getPointAtLength(Math.min(len, s + 1)), n = Math.atan2(b.y - a.y, b.x - a.x) + Math.PI / 2;
        const t = Math.max(0.7, thick * (0.55 + 0.42 * Math.sin(s / 97) + 0.24 * Math.sin(s / 31 + 2)) * Math.min(1, s / 60 + 0.2, (len - s) / 60 + 0.2));
        L.push(`${(a.x + Math.cos(n) * t).toFixed(1)} ${(a.y + Math.sin(n) * t).toFixed(1)}`);
        Rr.unshift(`${(a.x - Math.cos(n) * t).toFixed(1)} ${(a.y - Math.sin(n) * t).toFixed(1)}`);
      }
      ink.setAttribute("d", "M" + L.concat(Rr).join("L") + "Z");
      const at = stops.map((_, i) => { let lo = 0, hi = len; for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; if (mask.getPointAtLength(m).y < pts[i + 1][1]) lo = m; else hi = m; } return lo; });
      const paint = (p: number) => {
        const s = len * p, q = mask.getPointAtLength(s);
        mask.style.strokeDasharray = `${s} ${len + 20}`;
        tip.setAttribute("cx", String(q.x)); tip.setAttribute("cy", String(q.y));
        stops.forEach((x, i) => x.toggleAttribute("data-on", s >= at[i] - 30));
      };
      st?.kill();
      if (still) { paint(1); return; }
      st = ScrollTrigger.create({ trigger: route, start: "top 62%", end: "bottom 62%", scrub: true, onUpdate: (x) => paint(x.progress), onRefresh: (x) => paint(x.progress) });
      paint(st.progress);
    };
    draw();
    const ro = new ResizeObserver(draw); ro.observe(route);
    document.fonts?.ready.then(() => { W = 0; draw(); });
    void el;
    return () => { ro.disconnect(); st?.kill(); };
  }, []);

  return (
    <section ref={root} id="experience" className="experience">
      <h2>Three years, three teams</h2>
      <div className="x-route">
        <svg ref={line} className="x-line" aria-hidden="true">
          <defs><mask id="brush" maskUnits="userSpaceOnUse" x="-50" y="-50" width="9999" height="99999"><path className="reveal" fill="none" stroke="#fff" strokeWidth="40" /></mask></defs>
          <path className="ink" mask="url(#brush)" /><circle className="tip" r="7" />
        </svg>
        {experience.map((x) => (
          <article key={x.id} className="x-stop">
            <svg className="x-art" viewBox="0 0 240 200" aria-hidden="true">{art[x.id]}</svg>
            <h3>{x.company}</h3>
            <p className="x-year">{x.from} to {x.to}</p>
            <p><strong>{x.role}</strong>, {x.place.toLowerCase()}</p>
            <p>{x.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
