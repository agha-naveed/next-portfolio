"use client";
import { useRef } from "react";
import { gsap, NO_PREF, unhide, useGSAP } from "@/lib/anim";
import { slideUp } from "./Reveal";

// Entrance: the dark panel starts as a small card and scales out to full size. Once it has opened,
// the name slides up out of a mask and the intro line and buttons slide up behind it.
// When the name has landed it gets its spotlight.
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(NO_PREF, () => {
      const h1 = title.current!;
      // The spotlight needs the letters free of transforms, so it is switched on only once the slide has finished.
      slideUp(h1, { delay: 0.8, onComplete: () => h1.classList.add("spot") });
      unhide(root.current!);
      gsap.timeline()
        .fromTo("[data-panel]", { clipPath: "inset(36% 24% 36% 24% round 2rem)" }, { clipPath: "inset(0% 0% 0% 0% round 2rem)", duration: 1.1, ease: "power4.inOut" })
        .fromTo("[data-intro]", { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 1, ease: "expo.out" }, 1.2)
        .fromTo("[data-cta]", { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 1, ease: "expo.out" }, 1.35);
    });

    // Reduced motion: no intro, so the spotlight is available straight away.
    mm.add("(prefers-reduced-motion: reduce)", () => { title.current!.classList.add("spot"); });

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
        <h1 ref={title} className="pre-fade max-w-5xl text-balance text-[clamp(3.25rem,10vw,9rem)] font-semibold leading-[0.95] tracking-tighter">
          Syed Naveed Abbas
        </h1>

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
