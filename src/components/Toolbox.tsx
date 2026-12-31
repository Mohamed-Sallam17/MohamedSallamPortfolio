"use client";
/** Tools fall from the top and pile up. They can be picked up and thrown. */
import { useEffect, useRef } from "react";
import Matter from "matter-js";
import { reducedMotion } from "@/lib/gsap";
import { tools } from "@/data/profile";

const chips = tools.flatMap((t, g) => t.items.map((name) => ({ name, g })));

export default function Toolbox() {
  const box = useRef<HTMLUListElement>(null);
  const jump = useRef<(g: number) => void>(() => {});

  useEffect(() => {
    const el = box.current!;
    if (reducedMotion()) return;
    const { Engine, Bodies, Body, Composite, Constraint } = Matter;
    const items = [...el.children] as HTMLElement[];
    let stop = () => {}, width = 0, seen = false;

    const start = () => {
      stop();
      const W = (width = el.clientWidth), H = el.clientHeight, engine = Engine.create({ enableSleeping: true });
      el.dataset.live = "1";
      const wall = { isStatic: true, friction: 0.6 };
      Composite.add(engine.world, [Bodies.rectangle(W / 2, H + 50, W * 3, 100, wall), Bodies.rectangle(-50, H / 2 - 2000, 100, H + 5000, wall), Bodies.rectangle(W + 50, H / 2 - 2000, 100, H + 5000, wall)]);
      const order = items.map((_, i) => (i * 7) % items.length);
      const bodies = items.map((n, i) => {
        const w = n.offsetWidth, h = n.offsetHeight, k = order[i];
        const b = Bodies.rectangle(w / 2 + 8 + ((k * 0.383 + 0.13) % 1) * Math.max(1, W - w - 16), -90 - k * (W < 700 ? 95 : 70), w, h, { chamfer: { radius: h / 2 - 1 }, restitution: 0.32, friction: 0.35, frictionAir: 0.012, density: 0.0015 });
        Body.setAngle(b, ((k % 5) - 2) * 0.22);
        return b;
      });
      Composite.add(engine.world, bodies);
      const wake = () => bodies.forEach((b) => Matter.Sleeping.set(b, false));
      jump.current = (g) => { wake(); bodies.forEach((b, i) => { if (chips[i].g === g) { Body.setVelocity(b, { x: (Math.random() - 0.5) * 9, y: -13 - Math.random() * 7 }); Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.25); } }); };

      let hold: Matter.Constraint | null = null, raf = 0, last = performance.now(), acc = 0, visible = true;
      const at = (e: PointerEvent) => { const r = el.getBoundingClientRect(); return { x: Math.max(0, Math.min(W, e.clientX - r.left)), y: Math.min(H, e.clientY - r.top) }; };
      const down = (e: PointerEvent) => {
        const i = items.indexOf((e.target as HTMLElement).closest("li") as HTMLElement); if (i < 0) return;
        wake(); const p = at(e), b = bodies[i];
        hold = Constraint.create({ pointA: p, bodyB: b, pointB: { x: p.x - b.position.x, y: p.y - b.position.y }, stiffness: 0.12, damping: 0.1, length: 0 });
        Composite.add(engine.world, hold); items[i].setPointerCapture(e.pointerId);
      };
      const move = (e: PointerEvent) => { if (hold) hold.pointA = at(e); };
      const up = () => { if (hold) { Composite.remove(engine.world, hold); hold = null; } };
      el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
      const loop = (t: number) => {
        raf = requestAnimationFrame(loop);
        acc = Math.min(50, acc + t - last); last = t;
        if (!visible) { acc = 0; return; }
        while (acc >= 16.6) { Engine.update(engine, 16.6); acc -= 16.6; }
        bodies.forEach((b, i) => {
          if (Math.hypot(b.velocity.x, b.velocity.y) > 38) Body.setSpeed(b, 38);
          items[i].style.transform = `translate(${b.position.x - items[i].offsetWidth / 2}px,${b.position.y - items[i].offsetHeight / 2}px) rotate(${b.angle}rad)`;
        });
      };
      raf = requestAnimationFrame(loop);
      const io = new IntersectionObserver(([x]) => { visible = x.isIntersecting; }); io.observe(el);
      stop = () => {
        cancelAnimationFrame(raf); io.disconnect(); Engine.clear(engine);
        el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up);
      };
    };
    el.dataset.wait = "1";
    const io = new IntersectionObserver(([x]) => { if (x.isIntersecting && !seen) { seen = true; delete el.dataset.wait; document.fonts.ready.then(start); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    const ro = new ResizeObserver(() => { if (seen && width && Math.abs(el.clientWidth - width) > 4) start(); });
    ro.observe(el);
    return () => { stop(); io.disconnect(); ro.disconnect(); };
  }, []);

  return (
    <section className="toolbox">
      <div className="t-head">
        <h2>What I build with</h2>
        <div className="t-keys">{tools.map((t, g) => <button key={t.group} className={`g${g}`} onClick={() => jump.current(g)}>{t.group}</button>)}</div>
      </div>
      <ul ref={box} className="t-box" data-cursor="Throw">{chips.map((c) => <li key={c.name} className={`g${c.g}`}>{c.name}</li>)}</ul>
    </section>
  );
}
