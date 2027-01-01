"use client";
/** A sentence the visitor completes by tapping its words. It becomes a ready WhatsApp message or email. */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { brief, profile } from "@/data/profile";

const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function StartProject() {
  const [picked, setPicked] = useState<number[]>(brief.map(() => 0));
  const [open, setOpen] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const word = (i: number) => root.current!.querySelectorAll<HTMLElement>(".s-word > button")[i];

  const [need, platform, have, when] = brief.map((b, i) => b.options[picked[i]].text);
  const message = `Hello Mohamed, I need ${need} on ${platform}. I have ${have} and I want to start ${when}.`;
  const whatsapp = `https://wa.me/${profile.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent("New project")}&body=${encodeURIComponent(message)}`;

  const close = (back = true) => { const i = open; setOpen(null); if (back && i !== null) word(i).focus({ preventScroll: true }); };
  const choose = (i: number, k: number) => { setPicked((p) => p.map((v, n) => (n === i ? k : v))); close(); };

  // keep the list inside the screen and start on the chosen answer
  useLayout(() => {
    if (open === null) return;
    const list = root.current!.querySelector<HTMLElement>(".s-list")!;
    list.style.setProperty("--x", "0px");
    if (innerWidth > 860) list.style.setProperty("--x", `${Math.min(0, innerWidth - 24 - list.getBoundingClientRect().right)}px`);
    list.querySelector<HTMLElement>("[aria-selected=true]")?.focus({ preventScroll: true });
    const away = (e: PointerEvent) => { if (!(e.target as Element).closest(".s-word")) setOpen(null); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const keys = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key === "Tab") { close(); return; }
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const all = [...e.currentTarget.querySelectorAll<HTMLElement>("[role=option]")];
    all[(all.indexOf(document.activeElement as HTMLElement) + step + all.length) % all.length].focus({ preventScroll: true });
  };

  return (
    <section ref={root} id="start" className="start" aria-labelledby="start-title">
      <div>
        <h2 id="start-title">Start a project</h2>
        <p className="s-line">
          {brief.map((b, i) => (
            <span key={b.id}>
              {i ? " " : ""}{b.before.replace(/^, /, "")}{" "}
              <span className="s-word" data-open={open === i || undefined}>
                <button type="button" aria-haspopup="listbox" aria-expanded={open === i} aria-label={`${b.ask} ${b.options[picked[i]].label}`} onClick={() => (open === i ? close() : setOpen(i))}>
                  <span key={picked[i]}>{b.options[picked[i]].text}</span>
                </button>
                {open === i && (
                  <>
                    <span className="s-scrim" onClick={() => close()} />
                    <span className="s-list" role="listbox" aria-label={b.ask} onKeyDown={keys}>
                      <span className="s-ask" aria-hidden="true">{b.ask}</span>
                      {b.options.map((o, k) => (
                        <button type="button" key={o.label} role="option" aria-selected={picked[i] === k} tabIndex={-1} onClick={() => choose(i, k)}>{o.label}</button>
                      ))}
                    </span>
                  </>
                )}
                {brief[i + 1] ? (brief[i + 1].before.startsWith(",") ? "," : "") : "."}
              </span>
            </span>
          ))}
        </p>
      </div>
      <div className="s-send">
        <p aria-live="polite"><strong>Your message</strong>{message}</p>
        <div>
          <a className="btn" href={whatsapp} target="_blank" rel="noreferrer">Send it on WhatsApp</a>
          <a className="btn line" href={mail}>Email it</a>
        </div>
      </div>
    </section>
  );
}
