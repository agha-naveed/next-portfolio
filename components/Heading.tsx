"use client";
import { useRef, type ReactNode } from "react";
import { gsap, NO_PREF, unhide, useGSAP } from "@/lib/anim";

/** A section heading that rises out of a masked line once, when it scrolls into view. */
export default function Heading({ children, className = "", as: Tag = "h2" }: {
  children: ReactNode; className?: string; as?: "h2" | "h3";
}) {
  const root = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(NO_PREF, () => {
      const el = root.current!;
      unhide(el);
      gsap.fromTo(el.querySelector("span > span"), { yPercent: 110 }, {
        yPercent: 0, duration: 1.1, ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <Tag ref={root} className={className}>
      {/* Padding plus negative margin keep descenders visible inside the mask without moving the layout. */}
      <span className="block overflow-hidden py-[0.1em] -my-[0.1em]">
        <span className="pre-rise block">{children}</span>
      </span>
    </Tag>
  );
}
