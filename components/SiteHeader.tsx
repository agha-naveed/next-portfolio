"use client";
import { useRef } from "react";
import { gsap, NO_PREF, unhide, useGSAP } from "@/lib/anim";

/** Sticky header. It fades in once the hero panel has opened. */
export default function SiteHeader() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(NO_PREF, () => {
      unhide(root.current!);
      gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.8, delay: 1.2, ease: "power3.out" });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <header ref={root} className="pre-fade sticky top-0 z-10 border-b border-black/5 bg-white/75 backdrop-blur-xl">
      <nav className="mx-auto flex h-12 max-w-5xl items-center justify-between px-5 text-sm">
        <a href="#top" className="font-semibold">Agha Naveed</a>
        <div className="flex gap-6"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></div>
      </nav>
    </header>
  );
}
