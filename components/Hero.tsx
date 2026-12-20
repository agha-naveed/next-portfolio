"use client";
import { useRef } from "react";
import { gsap, NO_PREF, unhide, useGSAP } from "@/lib/anim";

// Entrance, in order: the dark panel opens from a small card, the name rises out of a mask,
// then the intro line and the buttons arrive. About 1.6s in total.
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(NO_PREF, () => {
      const el = root.current!;
      unhide(el);
      gsap.timeline()
        .fromTo("[data-panel]", { clipPath: "inset(36% 24% 36% 24% round 2rem)" }, { clipPath: "inset(0% 0% 0% 0% round 2rem)", duration: 1.1, ease: "power4.inOut" })
        .fromTo("[data-name]", { yPercent: 115 }, { yPercent: 0, duration: 1, ease: "expo.out" }, 0.6)
        .fromTo("[data-intro]", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out" }, 1.2)
        .fromTo("[data-cta]", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out" }, 1.35);
    });
    return () => mm.revert();
  }, { scope: root });

  // Moves the spotlight on the headline. Writes CSS variables directly, so nothing re-renders.
  function move(e: React.PointerEvent<HTMLElement>) {
    const el = title.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  }

  return (
    <section ref={root} className="p-3 md:p-5">
      {/* Only mouse-like devices get the dimmed headline with a spotlight; touch screens see plain white text. */}
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          .spot {
            background: radial-gradient(circle 260px at var(--x, 25%) var(--y, 40%), #fff 0%, rgb(255 255 255 / 0.5) 100%);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
          }
        }
      `}</style>

      <div
        data-panel
        onPointerMove={move}
        className="pre-panel mx-auto flex min-h-[calc(100svh-5rem)] max-w-[96rem] flex-col justify-between gap-16 rounded-[2rem] bg-ink p-6 text-white md:p-12"
      >
        {/* The mask clips the name while it rises. Padding and the negative margin keep descenders visible without changing the layout. */}
        <div className="max-w-5xl overflow-hidden py-[0.12em] -my-[0.12em]">
          <h1
            ref={title}
            data-name
            className="pre-rise spot text-balance text-[clamp(3.25rem,10vw,9rem)] font-semibold leading-[0.95] tracking-tighter"
          >
            Syed Naveed Abbas
          </h1>
        </div>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p data-intro className="pre-fade max-w-md text-lg text-white/70 md:text-xl">
            Full-stack engineer. I design the database, the API and the interface, and ship them to web, mobile and desktop.
          </p>
          <div data-cta className="pre-fade flex items-center gap-6">
            <a href="#work" className="rounded-full bg-white px-6 py-3 text-ink hover:bg-white/90 focus-visible:outline-white">See the work</a>
            <a href="#contact" className="hover:underline focus-visible:outline-white">Get in touch</a>
          </div>
        </div>
      </div>
    </section>
  );
}
