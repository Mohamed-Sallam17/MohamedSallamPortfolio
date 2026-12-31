"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { asset } from "@/lib/asset";
import { ScrollTrigger } from "@/lib/gsap";
import type { Project } from "@/lib/projects";
import { TLink } from "./Shell";

export default function WorkGrid({ projects, platforms }: { projects: Project[]; platforms: string[] }) {
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((p) => filter === "All" || p.platform === filter);
  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 600); return () => clearTimeout(t); }, [filter]);
  return (
    <section className="work">
      <h1>All Projects</h1>
      <div className="filters" role="group" aria-label="Filter by platform">
        {["All", ...platforms].map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {filter === f && <motion.i layoutId="pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span>{f} <small>{f === "All" ? projects.length : projects.filter((p) => p.platform === f).length}</small></span>
          </button>
        ))}
      </div>
      <div className="grid">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}>
              <TLink href={`/work/${p.slug}`} className="card" data-cursor="Open" style={{ "--bg": p.colors.background } as React.CSSProperties}>
                <div className="shot"><img src={asset(p.images.strip)} width={900} height={2700} alt={`${p.title} home page`} loading="lazy" /></div>
                <h2>{p.title}</h2>
                <p>{p.type} on {p.platform}</p>
              </TLink>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
