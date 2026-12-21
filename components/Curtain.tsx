"use client";
import { useRef } from "react";
import { gsap, NO_PREF, useGSAP } from "@/lib/anim";

/** Full-screen loading curtain: a counter runs to 100, then the curtain lifts to reveal the page. About 2.5s. */
export default function Curtain() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(NO_PREF, () => {
      const el = root.current!;
      const html = document.documentElement;
      const c = { v: 0 };
      html.style.overflow = "hidden"; // no scrolling while the curtain is down
      gsap.timeline({ onComplete: () => { html.style.overflow = ""; el.style.display = "none"; } })
        .to(c, { v: 100, duration: 1.2, ease: "power2.inOut", onUpdate: () => { num.current!.textContent = String(Math.round(c.v)); } })
        .to("[data-label]", { opacity: 0, y: -10, duration: 0.3 }, "+=0.1")
        .to(el, { yPercent: -100, duration: 0.9, ease: "power4.inOut" });
      return () => { html.style.overflow = ""; };
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <div ref={root} aria-hidden className="curtain fixed inset-0 z-[100] flex items-end justify-between bg-ink p-6 text-white md:p-12">
      <span data-label className="text-lg font-semibold">Agha Naveed</span>
      <span className="text-[clamp(4rem,14vw,12rem)] font-semibold leading-none tracking-tighter tabular-nums"><span ref={num}>0</span></span>
    </div>
  );
}
