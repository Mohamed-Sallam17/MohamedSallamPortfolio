"use client";
/** The photo as fine black-and-white dots. A lens under the pointer shows the real picture,
 *  and opens up to all of it when the pointer rests. */
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { asset } from "@/lib/asset";
import { reducedMotion } from "@/lib/gsap";
import { isGlass } from "@/lib/theme";

const vert = `
attribute vec4 seed; attribute vec3 tone;
uniform float form, leave, time, dpr, cell, base, pulse; uniform vec2 mouse; uniform float lens, lift;
varying float vA; varying vec3 vC;
void main(){
  vec2 p=position.xy;
  float k=clamp(form*1.6-seed.z*.6,0.,1.); k=1.-pow(1.-k,3.);
  float a=seed.x*6.2831;
  vec2 far=p+vec2(cos(a),sin(a))*(260.+seed.y*620.);
  p=mix(far,p,k);
  p+=vec2(cos(a+time*.5),sin(a*1.7+time*.4))*cell*.02;
  // the rim of the lens nudges the dots outwards
  vec2 d=p-mouse; float l=length(d);
  p+=normalize(d+.001)*exp(-pow((l-lens)/(cell*5.),2.))*cell*2.*step(1.,lens);
  // ring that runs through the face when a job is highlighted
  float w=exp(-pow((length(position.xy-vec2(0.,cell*10.))-pulse*cell*190.)/(cell*8.),2.));
  p+=normalize(position.xy+.01)*w*cell*1.6;
  // scrolling lifts the dots off
  float o=clamp(leave*1.7-seed.w*.7,0.,1.); o*=o;
  p+=vec2(cos(a)*220.*o, (420.+seed.y*620.)*o);
  vA=k*(1.-o);
  float lum=clamp((dot(tone,vec3(.3,.59,.11))-.07)*1.22+(seed.x-.5)*.13,0.,1.);
  float s=base>.5? cell*2.1 : cell*(.5+.78*sqrt(lum))*(1.+w*.3);
  vC=base>.5? vec3(.07+lift*.6+lum*.4) : vec3(.12+lift+lum*(.9-lift));
  if(l<lens-cell) s=0.;
  gl_Position=projectionMatrix*vec4(p,0.,1.); gl_PointSize=s*dpr*(.35+.65*k);
}`;
const frag = `uniform float base; varying float vA; varying vec3 vC;
void main(){ float d=length(gl_PointCoord-.5); float a=base>.5? step(d,.5) : 1.-smoothstep(.5-fwidth(d)*1.2,.5,d); if(a*vA<.01) discard; gl_FragColor=vec4(vC,a*vA); }`;

const flat = `varying vec2 vP; uniform vec2 view; void main(){ vP=position.xy*view; gl_Position=vec4(position.xy*2.,0.,1.); }`;
const photo = `uniform sampler2D map; uniform vec2 mouse; uniform float lens, leave, on, dpr; uniform vec4 rect; varying vec2 vP;
void main(){
  float l=length(vP-mouse), px=1./dpr;
  float in_=1.-smoothstep(lens-px,lens+px,l);
  vec2 uv=(vP-rect.xy)/rect.zw;
  vec4 t=(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)? vec4(0.) : texture2D(map,uv);
  float a=t.a*in_;
  float ring=(1.-smoothstep(1.2,1.2+px*1.5,abs(l-lens)))*step(2.,lens)*(1.-smoothstep(260.,420.,lens));
  vec3 c=mix(t.rgb,vec3(1.),ring); a=max(a,ring);
  gl_FragColor=vec4(c,a*on*(1.-smoothstep(.02,.16,leave)));
}`;

export default function DotPortrait({ progress, active }: { progress: React.RefObject<number>; active: number }) {
  const host = useRef<HTMLDivElement>(null);
  const pulse = useRef(9);
  const [fallback, setFallback] = useState(false);
  useEffect(() => { pulse.current = 0; }, [active]);

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false }); }
    catch { setFallback(true); return; }
    const still = reducedMotion(), dpr = Math.min(devicePixelRatio, 2);
    renderer.setPixelRatio(dpr); renderer.setClearColor(0, 0);
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
    const shared = { form: { value: still ? 1 : 0 }, leave: { value: 0 }, time: { value: 0 }, dpr: { value: dpr }, cell: { value: 5 }, pulse: { value: 9 }, mouse: { value: new THREE.Vector2(9999, 9999) }, lens: { value: 0 }, lift: { value: isGlass ? 0.13 : 0 } };
    const mat = (base: number) => new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, transparent: true, depthTest: false, depthWrite: false,
      uniforms: { ...shared, base: { value: base } } });
    const under = mat(1), over = mat(0);
    let geo = new THREE.BufferGeometry();
    const a = new THREE.Points(geo, under), b = new THREE.Points(geo, over);
    a.renderOrder = 0; b.renderOrder = 1; a.frustumCulled = b.frustumCulled = false;
    const tex = new THREE.Texture(); tex.colorSpace = THREE.NoColorSpace; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
    const real = new THREE.ShaderMaterial({ vertexShader: flat, fragmentShader: photo, transparent: true, depthTest: false, depthWrite: false,
      uniforms: { map: { value: tex }, mouse: shared.mouse, lens: shared.lens, leave: shared.leave, dpr: shared.dpr, on: { value: 0 }, rect: { value: new THREE.Vector4() }, view: { value: new THREE.Vector2() } } });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), real); quad.renderOrder = 2; quad.frustumCulled = false;
    scene.add(a, b, quad);

    let px: ImageData | null = null, W = 0, H = 0, raf = 0, visible = true, last = performance.now(), dead = false;
    const build = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!px || !w || !h || (w === W && Math.abs(h - H) < 90 && w < 860)) return; // ignore the phone address bar
      W = w; H = h;
      renderer.setSize(w, h);
      camera.left = -w / 2; camera.right = w / 2; camera.top = h / 2; camera.bottom = -h / 2; camera.updateProjectionMatrix();
      const ratio = px.width / px.height, ih = Math.min(h, (w * (w < 860 ? 1.26 : 0.76)) / ratio), iw = ih * ratio;
      // whole device pixels, otherwise the grid shimmers into stripes
      const cell = Math.max(3, Math.round(Math.max(w < 860 ? 1.75 : 2.1, ih / 310) * dpr)) / dpr, step = Math.max(cell - 1 / dpr, Math.round(cell * 0.87 * dpr) / dpr), half = Math.floor((cell * dpr) / 2) / dpr;
      shared.cell.value = cell;
      real.uniforms.rect.value.set(-iw / 2, h / 2 - h, iw, ih); real.uniforms.view.value.set(w, h);
      const pos: number[] = [], seed: number[] = [], tone: number[] = [];
      for (let y = cell / 2, row = 0; y < ih; y += step, row++) {
        for (let x = row % 2 ? cell / 2 + half : cell / 2; x < iw; x += cell) {
          const i = (Math.floor((y / ih) * px.height) * px.width + Math.floor((x / iw) * px.width)) * 4;
          if (px.data[i + 3] < 130) continue;
          // the bottom breaks up into loose dots
          const edge = Math.min(1, (ih - y) / (ih * 0.08));
          if (Math.random() > edge * 1.15) continue;
          pos.push(x - iw / 2, h / 2 - (h - ih) - y, 0);
          seed.push(Math.random(), Math.random(), Math.random(), Math.min(1, (y / ih) * 0.75 + Math.random() * 0.25));
          tone.push(px.data[i] / 255, px.data[i + 1] / 255, px.data[i + 2] / 255);
        }
      }
      geo.dispose(); geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute("seed", new THREE.Float32BufferAttribute(seed, 4));
      geo.setAttribute("tone", new THREE.Float32BufferAttribute(tone, 3));
      a.geometry = b.geometry = geo;
      if (still) renderer.render(scene, camera);
    };
    const img = new Image();
    img.onload = () => {
      if (dead) return;
      const c = document.createElement("canvas"); c.width = img.naturalWidth; c.height = img.naturalHeight;
      const x = c.getContext("2d", { willReadFrequently: true })!; x.drawImage(img, 0, 0);
      px = x.getImageData(0, 0, c.width, c.height); tex.image = img; tex.needsUpdate = true; build();
    };
    img.src = asset("/face.webp");

    const goal = new THREE.Vector2(); let over_ = false, moved = 0, touchUntil = 0, idle = 0;
    const inside = (x: number, y: number) => { const q = real.uniforms.rect.value as THREE.Vector4; return Math.abs(x) < q.z * 0.42 && y > q.y - 90 && y < q.y + q.w * 1.02; };
    const aim = (e: PointerEvent) => {
      const r = el.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = r.height / 2 - (e.clientY - r.top);
      const far = Math.hypot(x - goal.x, y - goal.y);
      const was = over_; over_ = inside(x, y);
      if (over_ && !was && shared.lens.value < 4) shared.mouse.value.set(x, y);
      if (over_) goal.set(x, y);
      if (far > 5) moved = performance.now();
      idle = performance.now();
    };
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") aim(e); };
    const tap = (e: PointerEvent) => { if (e.pointerType !== "mouse") { aim(e); if (over_) touchUntil = performance.now() + 2800; over_ = false; } };
    const leave = () => { over_ = false; };
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!visible || !px) return;
      if (document.documentElement.dataset.ready) shared.form.value = Math.min(1, shared.form.value + dt / 1.9);
      const formed = shared.form.value >= 1;
      real.uniforms.on.value = formed ? 1 : 0;
      shared.time.value += dt; pulse.current += dt * 1.15; shared.pulse.value = pulse.current;
      shared.leave.value += ((progress.current ?? 0) - shared.leave.value) * 0.18;
      const q = real.uniforms.rect.value as THREE.Vector4, small = q.w * 0.17, all = q.w * 1.25;
      let want = 0;
      if (formed) {
        if (!idle) idle = now - 5200;
        if (over_) want = now - moved > 420 ? all : small;
        else if (now < touchUntil) want = now > touchUntil - 2500 ? all : small;
        else if (now - idle > 6000) { // nobody is pointing: the lens crosses the eyes by itself
          const t = (now - idle - 6000) / 3600;
          if (t > 1) idle = now; else {
            want = small * Math.min(1, Math.sin(Math.PI * t) * 2.2);
            goal.set(q.z * 0.2 * -Math.cos(Math.PI * t), q.y + q.w * (0.58 - 0.1 * Math.sin(Math.PI * 2 * t)));
            if (shared.lens.value < 4) shared.mouse.value.copy(goal);
          }
        }
      }
      shared.mouse.value.lerp(goal, 0.2);
      shared.lens.value += (want - shared.lens.value) * (want > small * 1.5 ? 0.045 : 0.12);
      if (!want && shared.lens.value < 1) shared.lens.value = 0;
      renderer.render(scene, camera);
    };
    const ro = new ResizeObserver(build); ro.observe(el);
    const io = new IntersectionObserver(([x]) => { visible = x.isIntersecting; }); io.observe(el);
    if (!still) {
      loop();
      addEventListener("pointermove", move, { passive: true }); addEventListener("pointerdown", tap, { passive: true });
      document.addEventListener("mouseleave", leave);
    }
    return () => {
      dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      removeEventListener("pointermove", move); removeEventListener("pointerdown", tap);
      document.removeEventListener("mouseleave", leave);
      geo.dispose(); under.dispose(); over.dispose(); real.dispose(); tex.dispose(); quad.geometry.dispose(); renderer.dispose(); renderer.domElement.remove();
    };
  }, [progress]);

  return <div ref={host} className="dots" role="img" aria-label="Portrait of Mohamed Sallam made of dots">{fallback && <img src={asset("/mohamed.webp")} alt="" />}</div>;
}
