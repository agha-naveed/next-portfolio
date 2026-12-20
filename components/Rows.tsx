"use client";
import { useRef, type ReactNode } from "react";
import { gsap, NO_PREF, unhide, useGSAP } from "@/lib/anim";

/**
 * Wraps a list of rows. Each child marked `data-row` draws its top rule (`.rule`),
 * then brings in its content (`.cell`) as it scrolls into view.
 */
export default function Rows({ children, className = "" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(NO_PREF, () => {
      const el = root.current!;
      unhide(el);
      el.querySelectorAll("[data-row]").forEach((row) => {
        gsap.timeline({ scrollTrigger: { trigger: row, start: "top 90%", once: true } })
          .fromTo(row.querySelector(".rule"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power3.inOut" })
          .fromTo(row.querySelectorAll(".cell"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power2.out" }, "-=0.55");
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return <div ref={root} className={className}>{children}</div>;
}
