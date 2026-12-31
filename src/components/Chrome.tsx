"use client";
/** Branded scrollbar and the label that follows the mouse. */
import { useEffect, useRef } from "react";
import { gsap, reducedMotion } from "@/lib/gsap";
import { cssColor, look } from "@/lib/theme";

/** Mouse arrow and browser bar take their colours from colors.css. */
function paintBrowser() {
  const rgb = (n: string) => `rgb(${cssColor(n).join()})`, root = document.documentElement;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", rgb("--color-bg"));
  const arrow = (fill: string, line: string) => {
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const x = c.getContext("2d")!; x.scale(2, 2);
    const p = new Path2D("M4 3 L25 13.5 Q27.5 15 24.8 16.3 L17.5 18.8 L14.8 25.8 Q13.5 28.5 12 25.8 Z");
    x.lineJoin = "round"; x.lineWidth = 2.6; x.strokeStyle = line; x.fillStyle = fill; x.fill(p); x.stroke(p);
    return `image-set(url(${c.toDataURL()}) 2x) 4 3`;
  };
  root.style.setProperty("--mouse", arrow(rgb("--color-accent"), rgb("--color-on-accent")) + ", auto");
  root.style.setProperty("--mouse-link", arrow(rgb("--color-text"), rgb("--color-on-accent")) + ", pointer");
}

export function ScrollBar() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = bar.current!, thumb = el.firstElementChild as HTMLElement;
    document.documentElement.classList.add("js");
    let y = -1, h = 0, v = 0, grab: number | null = null;
    const tick = () => {
      const all = document.documentElement.scrollHeight, view = innerHeight, track = el.clientHeight;
      el.hidden = all <= view + 2;
      const size = Math.max(54, (track * view) / all), top = (scrollY / Math.max(1, all - view)) * (track - size);
      if (y < 0) y = top;
      v += (Math.abs(top - y) - v) * 0.2; // stretches a little with speed
      if (Math.abs(top - y) < 0.05 && v < 0.05 && size === h) return;
      y = top; h = size;
      const extra = reducedMotion() ? 0 : Math.min(40, v * 5);
      thumb.style.height = size + extra + "px";
      thumb.style.transform = `translateY(${Math.max(0, Math.min(track - size - extra, y - extra / 2))}px)`;
    };
    gsap.ticker.add(tick);
    const to = (e: PointerEvent) => {
      const r = el.getBoundingClientRect(), size = thumb.offsetHeight;
      scrollTo({ top: ((e.clientY - r.top - grab!) / (r.height - size)) * (document.documentElement.scrollHeight - innerHeight), behavior: "instant" });
    };
    const down = (e: PointerEvent) => {
      const t = thumb.getBoundingClientRect();
      grab = e.clientY >= t.top && e.clientY <= t.bottom ? e.clientY - t.top : t.height / 2;
      el.setPointerCapture(e.pointerId); el.dataset.drag = "1"; e.preventDefault(); to(e);
    };
    const move = (e: PointerEvent) => { if (grab !== null) to(e); };
    const up = () => { grab = null; delete el.dataset.drag; };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    return () => {
      gsap.ticker.remove(tick);
      el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up);
    };
  }, []);
  return <div ref={bar} className="bar" aria-hidden="true"><i /></div>;
}

export function Cursor() {
  const tag = useRef<HTMLDivElement>(null);
  useEffect(() => { if (look === "gold") paintBrowser(); }, []);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = tag.current!, text = el.firstElementChild!;
    gsap.set(el, { scale: 0, transformOrigin: "0 0" });
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" }), y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
    let label = "", cx = 0, cy = 0;
    const check = () => {
      const next = (document.elementFromPoint(cx, cy)?.closest<HTMLElement>("[data-cursor]"))?.dataset.cursor ?? "";
      if (next === label) return;
      label = next;
      if (next) text.textContent = next;
      gsap.to(el, { scale: next ? 1 : 0, duration: 0.35, ease: next ? "back.out(2)" : "power2.in", overwrite: false });
    };
    const move = (e: PointerEvent) => { cx = e.clientX; cy = e.clientY; x(cx + 22); y(cy + 24); check(); };
    const out = () => { cx = cy = -1; check(); };
    addEventListener("pointermove", move, { passive: true }); addEventListener("scroll", check, { passive: true }); document.addEventListener("mouseleave", out);
    return () => { removeEventListener("pointermove", move); removeEventListener("scroll", check); document.removeEventListener("mouseleave", out); };
  }, []);
  return <div ref={tag} className="tag" style={{ transform: "scale(0)" }} aria-hidden="true"><span>Open</span></div>;
}

/**
 * The header has no fill, only blur. When a bright screenshot passes behind it,
 * this marks the control with data-over="light" and its text turns dark.
 */
export function OverLight() {
  useEffect(() => {
    const c = document.createElement("canvas"); c.width = c.height = 1;
    const x = c.getContext("2d", { willReadFrequently: true })!;
    const check = () => {
      for (const el of document.querySelectorAll<HTMLElement>(".links a, .to-top")) {
        const r = el.getBoundingClientRect(); if (!r.width) continue;
        const img = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2).find((n) => n instanceof HTMLImageElement) as HTMLImageElement | undefined;
        let light = false;
        if (img?.complete && img.naturalWidth) {
          const b = img.getBoundingClientRect(), k = img.naturalWidth / b.width;
          const l = Math.max(b.left, r.left), t = Math.max(b.top, r.top), w = Math.min(b.right, r.right) - l, h = Math.min(b.bottom, r.bottom) - t;
          if (w > r.width * 0.5 && h > r.height * 0.5) {
            x.drawImage(img, (l - b.left) * k, (t - b.top) * k, w * k, h * k, 0, 0, 1, 1);
            const p = x.getImageData(0, 0, 1, 1).data; light = 0.3 * p[0] + 0.59 * p[1] + 0.11 * p[2] > 140;
          }
        }
        if (light) el.dataset.over = "light"; else delete el.dataset.over;
      }
    };
    const id = setInterval(check, 140);
    return () => clearInterval(id);
  }, []);
  return null;
}
