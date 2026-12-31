"use client";
/** Every project on a wheel. Scrolling turns it, one project at a time. */
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { asset } from "@/lib/asset";
import { ScrollTrigger, reducedMotion } from "@/lib/gsap";
import { cssColor, isFlat, isGlass } from "@/lib/theme";
import type { Project } from "@/lib/projects";
import { TLink, useNav } from "./Shell";

const vert = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const frag = `
uniform sampler2D map; uniform float scroll, win, on, ratio, near; uniform vec3 tint, fog; varying vec2 vUv;
float box(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
void main(){
  vec2 uv=vUv; if(!gl_FrontFacing) uv.x=1.-uv.x;
  float d=box((uv-.5)*vec2(1.,ratio), vec2(.5,.5*ratio), .035);
  float a=1.-smoothstep(-fwidth(d),fwidth(d),d); if(a<.02) discard;
  vec3 c=mix(tint, texture2D(map, vec2(uv.x, 1.-win-scroll*(1.-win)+uv.y*win)).rgb, on);
  c=mix(fog, c, gl_FrontFacing? .5+.5*near : .3);
  gl_FragColor=vec4(c,a);
}`;

export default function Ring({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const current = useRef(0);
  const { go } = useNav();
  const goRef = useRef(go); goRef.current = go;

  useEffect(() => {
    const el = host.current!, n = projects.length, still = reducedMotion();
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setClearColor(0, 0);
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80), group = new THREE.Group();
    scene.add(group);
    const arc = (Math.PI * 2) / n, PW = 2.9, PH = 3.7, open = arc * 0.93, R = PW / open;
    const geo = new THREE.CylinderGeometry(R, R, PH, 16, 1, true, -open / 2, open);
    const loader = new THREE.TextureLoader(), sharp = innerWidth > 860;
    const mats = projects.map((p, i) => {
      const m = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, side: THREE.DoubleSide, alphaToCoverage: true,
        uniforms: { map: { value: null }, scroll: { value: 0 }, near: { value: 0 }, win: { value: PH / PW / 3 }, on: { value: 0 }, ratio: { value: PH / PW },
          fog: { value: isFlat ? new THREE.Vector3(...cssColor("--ground").map((c) => c / 255)) : isGlass ? new THREE.Vector3(0.05, 0.06, 0.13) : new THREE.Vector3(1, 1, 1) },
          tint: { value: new THREE.Color().setStyle(p.colors.background, THREE.LinearSRGBColorSpace) } } });
      const mesh = new THREE.Mesh(geo, m); mesh.rotation.y = i * arc; group.add(mesh);
      return m;
    });
    let loaded = false;
    const load = () => {
      if (loaded) return; loaded = true;
      projects.forEach((p, i) => loader.load(asset(sharp ? p.images.strip : p.images.texture), (t) => {
        t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; mats[i].uniforms.map.value = t; mats[i].userData.ready = true;
      }));
    };
    let target = 0, pos = 0, raf = 0, visible = false, near = 0;
    const st = ScrollTrigger.create({ trigger: root.current, start: "top top", end: "bottom bottom",
      onUpdate: (s) => {
        const f = s.progress * (n - 1), k = Math.round(f), d = f - k;
        target = k + Math.sign(d) * Math.pow(Math.abs(d) * 2, 2.6) / 2; // rests on each project
        if (k !== current.current) { current.current = k; setActive(k); }
      } });
    const size = () => {
      const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h); camera.aspect = w / h;
      const t = 2 * Math.tan(Math.PI / 12), dist = Math.max(PH / 0.88 / t, PW / 0.84 / (t * camera.aspect));
      camera.position.set(0, 1.5, R + dist); camera.lookAt(0, 0.12, R); camera.updateProjectionMatrix();
      // the caption sits on the bottom of the front page, so its blur has something behind it
      const cap = root.current!.querySelector(".r-cap")!, ph = (PH / (t * dist)) * h, top = cap.getBoundingClientRect().top - el.getBoundingClientRect().top;
      const down = Math.max(top + Math.min(70, h * 0.09) - (h + ph) / 2, 10 - (h - ph) / 2);
      camera.setViewOffset(w, h, 0, -down, w, h);
    };
    const draw = () => {
      pos += (target - pos) * (still ? 1 : 0.12);
      group.rotation.y = -pos * arc;
      mats.forEach((m, i) => {
        const off = Math.abs(i - pos), dist = Math.min(off, n - off), front = Math.max(0, 1 - dist);
        m.uniforms.near.value = Math.max(0, 1 - dist * 0.55);
        if (m.userData.ready) m.uniforms.on.value += (1 - m.uniforms.on.value) * 0.1;
        // the page in front slowly scrolls through itself
        const goal = i === current.current && !still ? 0.5 - 0.5 * Math.cos((performance.now() - near) / 2600) : 0;
        m.uniforms.scroll.value += (goal * front - m.uniforms.scroll.value) * 0.05;
      });
      renderer.render(scene, camera);
    };
    let was = -1;
    const loop = () => { raf = requestAnimationFrame(loop); if (!visible) return; if (was !== current.current) { was = current.current; near = performance.now(); } draw(); };
    const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(el);
    const pre = new IntersectionObserver(([e]) => { if (e.isIntersecting) load(); }, { rootMargin: "150% 0px" }); pre.observe(root.current!);
    size(); loop();

    // Dragging sideways turns the wheel by moving the page
    let x0: number | null = null, moved = 0;
    const down = (e: PointerEvent) => { x0 = e.clientX; moved = 0; };
    const move = (e: PointerEvent) => {
      if (x0 === null) return; const dx = e.clientX - x0; x0 = e.clientX; moved += Math.abs(dx);
      scrollBy({ top: -dx * ((root.current!.offsetHeight - innerHeight) / (n - 1)) / 260, behavior: "instant" });
    };
    const up = () => { x0 = null; };
    const click = () => { if (moved < 6) goRef.current("/work/" + projects[current.current].slug); };
    el.addEventListener("pointerdown", down); addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up); el.addEventListener("click", click);
    return () => {
      cancelAnimationFrame(raf); st.kill(); ro.disconnect(); io.disconnect(); pre.disconnect();
      el.removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); el.removeEventListener("click", click);
      geo.dispose(); mats.forEach((m) => { m.uniforms.map.value?.dispose(); m.dispose(); }); renderer.dispose(); renderer.domElement.remove();
    };
  }, [projects]);

  const p = projects[active];
  return (
    <section ref={root} id="ring" className="ring" style={{ height: `${projects.length * 32 + 100}vh` }} aria-label="All projects on a wheel">
      <div className="r-stage">
        <div ref={host} className="r-view" data-cursor="Drag" aria-hidden="true" />
        <div className="r-cap">
          <div key={p.slug}><h2>{p.title}</h2><p>{p.type} on {p.platform}</p></div>
          <TLink className="btn" href={`/work/${p.slug}`}>Open the full page</TLink>
        </div>
      </div>
    </section>
  );
}
