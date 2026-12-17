"use client";
import { useRef } from "react";

export default function Hero() {
  const title = useRef<HTMLHeadingElement>(null);

  // Moves the spotlight on the headline. Writes CSS variables directly, so nothing re-renders.
  function move(e: React.PointerEvent<HTMLElement>) {
    const el = title.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  }

  return (
    <section className="p-3 md:p-5">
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
        onPointerMove={move}
        className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-[96rem] flex-col justify-between gap-16 rounded-[2rem] bg-ink p-6 text-white md:p-12"
      >
        <h1
          ref={title}
          className="spot max-w-5xl text-balance text-[clamp(3.25rem,10vw,9rem)] font-semibold leading-[0.95] tracking-tighter"
        >
          Syed Naveed Abbas
        </h1>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg text-white/70 md:text-xl">
            Full-stack engineer building web, mobile and AI products.
          </p>
          <div className="flex items-center gap-6">
            <a href="#work" className="rounded-full bg-white px-6 py-3 text-ink hover:bg-white/90 focus-visible:outline-white">See the work</a>
            <a href="#contact" className="hover:underline focus-visible:outline-white">Get in touch</a>
          </div>
        </div>
      </div>
    </section>
  );
}