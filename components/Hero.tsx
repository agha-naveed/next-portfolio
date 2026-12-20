"use client";
import { useRef } from "react";
import { motion } from "framer-motion";

const inOut = [0.76, 0, 0.24, 1] as const; // same curve as the menu overlay
const out = [0.16, 1, 0.3, 1] as const;

// Entrance, in order: the dark panel opens from a small card, the name rises out of a mask,
// then the intro line and the buttons arrive. About 1.6s in total.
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

      <motion.div
        onPointerMove={move}
        initial={{ clipPath: "inset(36% 24% 36% 24% round 2rem)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
        transition={{ duration: 1.1, ease: inOut }}
        className="no-motion mx-auto flex min-h-[calc(100svh-5rem)] max-w-[96rem] flex-col justify-between gap-16 rounded-[2rem] bg-ink p-6 text-white md:p-12"
      >
        {/* The mask clips the name while it rises. Padding and the negative margin keep descenders visible without changing the layout. */}
        <div className="max-w-5xl overflow-hidden py-[0.12em] -my-[0.12em]">
          <motion.h1
            ref={title}
            initial={{ y: "115%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: out, delay: 0.6 }}
            className="no-motion spot text-balance text-[clamp(3.25rem,10vw,9rem)] font-semibold leading-[0.95] tracking-tighter"
          >
            Syed Naveed Abbas
          </motion.h1>
        </div>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: out, delay: 1.2 }}
            className="no-motion max-w-md text-lg text-white/70 md:text-xl"
          >
            Full-stack engineer. I design the database, the API and the interface, and ship them to web, mobile and desktop.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: out, delay: 1.35 }}
            className="no-motion flex items-center gap-6"
          >
            <a href="#work" className="rounded-full bg-white px-6 py-3 text-ink hover:bg-white/90 focus-visible:outline-white">See the work</a>
            <a href="#contact" className="hover:underline focus-visible:outline-white">Get in touch</a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
