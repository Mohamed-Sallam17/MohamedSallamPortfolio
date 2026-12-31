"use client";
import { useEffect, useRef } from "react";
import { gsap, reducedMotion } from "@/lib/gsap";
import { asset, isPreview } from "@/lib/asset";
import { profile } from "@/data/profile";
import { Wordmark } from "./Logo";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".sign path", { yPercent: 110, stagger: 0.08, duration: 0.9, ease: "back.out(1.6)", scrollTrigger: { trigger: ".sign", start: "top 88%" } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <footer ref={root} id="contact" className="contact">
      <div className="ct-top">
        <h2>Tell me what you want to build</h2>
        <div>
          <p>A new store, a theme to customise or a company website. Send me the idea and I will reply with the next step.</p>
          <a className="btn" href={profile.whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          <ul>
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a href={`tel:${profile.phone.replace(/ /g, "")}`}>{profile.phone}</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
            {!isPreview && <li><a href={asset(profile.cv)} download>Download CV</a></li>}
          </ul>
        </div>
      </div>
      <div className="sign"><Wordmark /></div>
      <p className="legal">© 2026 Mohamed Sallam</p>
    </footer>
  );
}
